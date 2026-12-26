import { expect, test } from "@playwright/test";

// ButtonToggle
test("ButtonToggle page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/button-toggle");
  expect(await page.textContent("h1")).toBe("Svelte Button Toggle");
});

// ClipboardManager
test("ClipboardManager page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/clipboard-manager");
  expect(await page.textContent("h1")).toBe("Svelte Clipboard Manager");
});

// CommandPalette
test("CommandPalette page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/command-palette");
  expect(await page.textContent("h1")).toBe("Svelte Command Palette");
});

test("CommandPalette ignores mouse entry until the mouse moves", async ({ page }) => {
  await page.goto("/docs-examples/extend/command-palette");
  await page.getByRole("button", { name: "Open Command Palette" }).click();
  const input = page.getByRole("combobox");
  const save = page.getByRole("option", { name: "Save current file" });

  // A row appearing under a stationary cursor receives mouseenter without mousemove.
  await save.dispatchEvent("mouseenter");
  await expect(input).toHaveAttribute("aria-activedescendant", "new-file");
  await save.hover();
  await expect(input).toHaveAttribute("aria-activedescendant", "save");
});

test("CommandPalette selects and reveals the first match when the search changes", async ({ page }) => {
  await page.goto("/docs-examples/extend/command-palette");
  await page.getByRole("button", { name: "Open Command Palette" }).click();
  await page.mouse.move(0, 0);
  const input = page.getByRole("combobox");
  await input.press("ArrowDown");
  await expect(input).toHaveAttribute("aria-activedescendant", "open-file");
  await input.fill("theme");
  await expect(input).toHaveAttribute("aria-activedescendant", "theme-light");
  await expect(page.getByRole("option", { selected: true })).toHaveId("theme-light");

  // Clearing the filter brings back a first option that wasn't in the scrolled list.
  await input.fill("o");
  for (let i = 0; i < 8; i++) await input.press("ArrowDown");
  await expect(page.getByRole("option").first()).not.toBeInViewport();
  await input.press("Backspace");
  await expect(input).toHaveAttribute("aria-activedescendant", "new-file");
  await expect(page.getByRole("option", { selected: true })).toBeInViewport();
});

// Kanban
test("KanbanBoard page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/kanban-board");
  expect(await page.textContent("h1")).toBe("Svelte Kanban Board");
});

// Progressradial
test("Progressradial page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/progressradial");
  expect(await page.textContent("h1")).toBe("Svelte Progressradial");
});

// Scroll Spy
test("Scroll Spy page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/scroll-spy");
  expect(await page.textContent("h1")).toBe("Svelte Scroll Spy");
});

// Split Pane
test("Split Pane page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/split-pane");
  expect(await page.textContent("h1")).toBe("Svelte Split Pane");
});

// StepIndicator
test("StepIndicator page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/step-indicator");
  expect(await page.textContent("h1")).toBe("Svelte StepIndicator");
});

// Tags
test("Tags page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/tags");
  expect(await page.textContent("h1")).toBe("Svelte Tags");
});

// Tour
test("Tour page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/tour");
  expect(await page.textContent("h1")).toBe("Svelte Tour");
});

// VirtualList
test("VirtualList page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/virtual-list");
  expect(await page.textContent("h1")).toBe("Svelte Virtual List");
});

// VirtualMasonry
test("VirtualMasonry page should have h1", async ({ page }) => {
  await page.goto("/docs/extend/virtual-masonry");
  expect(await page.textContent("h1")).toBe("Svelte Virtual Masonry");
});
