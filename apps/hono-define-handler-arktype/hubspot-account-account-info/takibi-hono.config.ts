import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Account Account Info 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Account/Account%20Info/Rollouts/318954/2026-09/accountInfo.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Account/Account%20Info/Rollouts/318954/2026-09/accountInfo.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
