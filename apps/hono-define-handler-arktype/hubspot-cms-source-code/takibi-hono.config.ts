import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CMS Source Code 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CMS/Source%20Code/Rollouts/140886/2026-09/sourceCode.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CMS/Source%20Code/Rollouts/140886/2026-09/sourceCode.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
