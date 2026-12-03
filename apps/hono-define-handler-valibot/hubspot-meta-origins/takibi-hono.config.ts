import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Meta Origins 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Meta/Origins/Rollouts/302900/2026-09/origins.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Meta/Origins/Rollouts/302900/2026-09/origins.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
