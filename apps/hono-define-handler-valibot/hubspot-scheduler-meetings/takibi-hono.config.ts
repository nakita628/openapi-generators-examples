import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Scheduler Meetings 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/ca795a24a705245a78d41b1636d9ac06885b2790/PublicApiSpecs/Scheduler/Meetings/Rollouts/177892/2026-09/meetings.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Scheduler/Meetings/Rollouts/177892/2026-09/meetings.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
