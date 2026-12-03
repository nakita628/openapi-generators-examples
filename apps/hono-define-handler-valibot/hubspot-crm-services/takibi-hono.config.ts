import { defineConfig } from 'takibi-hono/config'

// CRM Services 2026-09, official OpenAPI spec:
// https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CRM/Services/Rollouts/321895/2026-09/services.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Services/Rollouts/321895/2026-09/services.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
