import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Communication Preferences Subscriptions 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/b7b854e8a067ae5c48b0658c03fa4f26f06c3d02/PublicApiSpecs/Communication%20Preferences/Subscriptions/Rollouts/176901/2026-09/subscriptions.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Communication%20Preferences/Subscriptions/Rollouts/176901/2026-09/subscriptions.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
