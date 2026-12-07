import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Settings Multicurrency 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/b7b854e8a067ae5c48b0658c03fa4f26f06c3d02/PublicApiSpecs/Settings/Multicurrency/Rollouts/145897/2026-09/multicurrency.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Settings/Multicurrency/Rollouts/145897/2026-09/multicurrency.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
