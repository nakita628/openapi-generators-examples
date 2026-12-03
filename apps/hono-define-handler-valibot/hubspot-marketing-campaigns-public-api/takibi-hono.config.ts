import { defineConfig } from 'takibi-hono/config'

// Marketing Campaigns Public Api 2026-09, official OpenAPI spec:
// https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Marketing/Campaigns%20Public%20Api/Rollouts/310984/2026-09/campaignsPublicApi.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Marketing/Campaigns%20Public%20Api/Rollouts/310984/2026-09/campaignsPublicApi.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
