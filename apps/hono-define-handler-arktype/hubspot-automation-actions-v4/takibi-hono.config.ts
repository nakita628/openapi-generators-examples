import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Automation Actions V4 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/ca795a24a705245a78d41b1636d9ac06885b2790/PublicApiSpecs/Automation/Actions%20V4/Rollouts/148901/2026-09/actionsV4.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Automation/Actions%20V4/Rollouts/148901/2026-09/actionsV4.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
