import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Commerce Payment Links 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/ca795a24a705245a78d41b1636d9ac06885b2790/PublicApiSpecs/Commerce/Payment%20Links/Rollouts/310885/2026-09/paymentLinks.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Commerce/Payment%20Links/Rollouts/310885/2026-09/paymentLinks.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
