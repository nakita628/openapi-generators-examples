import { defineConfig } from 'takibi-hono/config'

// Marketing Marketing Events 2026-09, official OpenAPI spec:
// https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Marketing/Marketing%20Events/Rollouts/129888/2026-09/marketingEvents.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Marketing/Marketing%20Events/Rollouts/129888/2026-09/marketingEvents.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
