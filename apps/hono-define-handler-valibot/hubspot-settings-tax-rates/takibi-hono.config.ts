import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Settings Tax Rates 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/13f6d6cf49c5e8c8e49c8d9800beba1e72578052/PublicApiSpecs/Settings/Tax%20Rates/Rollouts/207908/2026-09/taxRates.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Settings/Tax%20Rates/Rollouts/207908/2026-09/taxRates.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
