import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CRM Objects 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CRM/Objects/Rollouts/424/2026-09/objects.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Objects/Rollouts/424/2026-09/objects.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
