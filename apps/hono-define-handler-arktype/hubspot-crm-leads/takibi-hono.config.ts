import { defineConfig } from 'takibi-hono/config'

// Leads 2026-09, official OpenAPI spec:
// https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CRM/Leads/Rollouts/321895/2026-09/leads.json
export default defineConfig({ input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Leads/Rollouts/321895/2026-09/leads.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
