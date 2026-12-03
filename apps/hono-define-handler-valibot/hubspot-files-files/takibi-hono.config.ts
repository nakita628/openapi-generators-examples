import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Files Files 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Files/Files/Rollouts/319002/2026-09/files.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Files/Files/Rollouts/319002/2026-09/files.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
