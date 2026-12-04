import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Meta Origins 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/13f6d6cf49c5e8c8e49c8d9800beba1e72578052/PublicApiSpecs/Meta/Origins/Rollouts/302900/2026-09/origins.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Meta/Origins/Rollouts/302900/2026-09/origins.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
