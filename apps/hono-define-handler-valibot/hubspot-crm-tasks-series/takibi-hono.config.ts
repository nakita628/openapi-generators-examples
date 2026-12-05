import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CRM Tasks Series 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/57d609a6d913d5db230561648874371eb0cc4b7a/PublicApiSpecs/CRM/Tasks%20Series/Rollouts/320937/2026-09/tasksSeries.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Tasks%20Series/Rollouts/320937/2026-09/tasksSeries.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
