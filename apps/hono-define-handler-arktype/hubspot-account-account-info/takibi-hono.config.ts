import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Account Account Info 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/13f6d6cf49c5e8c8e49c8d9800beba1e72578052/PublicApiSpecs/Account/Account%20Info/Rollouts/318954/2026-09/accountInfo.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Account/Account%20Info/Rollouts/318954/2026-09/accountInfo.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
