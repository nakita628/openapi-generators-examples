import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Events Manage Event Definitions 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Events/Manage%20Event%20Definitions/Rollouts/138888/2026-09/manageEventDefinitions.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Events/Manage%20Event%20Definitions/Rollouts/138888/2026-09/manageEventDefinitions.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
