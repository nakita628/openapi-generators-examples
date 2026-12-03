import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Pages 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CMS/Pages/Rollouts/59888/2026-09/pages.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CMS/Pages/Rollouts/59888/2026-09/pages.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
