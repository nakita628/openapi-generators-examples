import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CRM Forecasts 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/f5e8fac018f39aaf987315e15a4f4071b066dc5b/PublicApiSpecs/CRM/Forecasts/Rollouts/260892/2026-09/forecasts.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Forecasts/Rollouts/260892/2026-09/forecasts.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
