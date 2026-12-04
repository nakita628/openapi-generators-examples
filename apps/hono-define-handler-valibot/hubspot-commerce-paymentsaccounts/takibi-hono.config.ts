import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Commerce Paymentsaccounts 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/13f6d6cf49c5e8c8e49c8d9800beba1e72578052/PublicApiSpecs/Commerce/Paymentsaccounts/Rollouts/320893/2026-09/paymentsaccounts.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Commerce/Paymentsaccounts/Rollouts/320893/2026-09/paymentsaccounts.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
