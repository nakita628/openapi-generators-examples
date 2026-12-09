import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Hubdb 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/ca795a24a705245a78d41b1636d9ac06885b2790/PublicApiSpecs/CMS/Hubdb/Rollouts/243927/2026-09/hubdb.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CMS/Hubdb/Rollouts/243927/2026-09/hubdb.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
