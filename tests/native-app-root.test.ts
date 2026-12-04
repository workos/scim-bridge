import { afterEach, expect, it, vi } from "vitest";

const { serve } = vi.hoisted(() => ({
  serve: vi.fn<(options: { fetch: (request: Request) => Promise<Response> }) => void>(),
}));
vi.mock("@hono/node-server", () => ({ serve }));
afterEach(() => vi.unstubAllEnvs());

it("serves no directory data at the standalone native app root", async () => {
  vi.stubEnv("APP_ROLE", "native-app");
  vi.stubEnv("DATABASE_DRIVER", "sqlite");
  vi.stubEnv("DATABASE_PATH", ":memory:");
  vi.stubEnv("DEMO_MODE", "false");
  vi.stubEnv("WEBHOOK_SECRET", "whsec_test");
  vi.stubEnv("WORKOS_API_KEY", undefined);
  await import("../server/index");

  const [{ fetch }] = serve.mock.calls[0];
  const response = await fetch(new Request("https://app.test/"));

  expect(response.status).toBe(404);
  expect(await response.text()).toBe("Not Found");
});
