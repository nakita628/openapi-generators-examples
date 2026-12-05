import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CMS Source Code 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/57d609a6d913d5db230561648874371eb0cc4b7a/PublicApiSpecs/CMS/Source%20Code/Rollouts/140886/2026-09/sourceCode.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CMS/Source%20Code/Rollouts/140886/2026-09/sourceCode.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
