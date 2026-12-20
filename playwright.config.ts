import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.E2E_BASE_URL ?? "http://localhost:4173";

// On a local Mac, use the installed Google Chrome so no Playwright Chromium has to be
// downloaded. CI and Linux (Docker, cloud) keep the Chromium pinned by the Playwright version.
const channel =
  process.platform === "darwin" && !process.env.CI ? "chrome" : undefined;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], channel } },
  ],
  // Only spin up a local server when no external preview URL was given.
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: "npm run build && npm run preview",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});
