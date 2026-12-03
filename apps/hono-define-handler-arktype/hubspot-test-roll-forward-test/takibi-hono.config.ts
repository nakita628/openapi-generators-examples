import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Test Roll Forward Test 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Test/Roll%20Forward%20Test/Rollouts/260892/2026-09/rollForwardTest.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Test/Roll%20Forward%20Test/Rollouts/260892/2026-09/rollForwardTest.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
