import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Events Events 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Events/Events/Rollouts/147897/2026-09/events.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Events/Events/Rollouts/147897/2026-09/events.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
