import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Authors 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CMS/Authors/Rollouts/635/2026-09/authors.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CMS/Authors/Rollouts/635/2026-09/authors.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
