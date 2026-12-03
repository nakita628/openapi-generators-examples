import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CRM Forecast Submissions 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CRM/Forecast%20Submissions/Rollouts/260892/2026-09/forecastSubmissions.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Forecast%20Submissions/Rollouts/260892/2026-09/forecastSubmissions.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
