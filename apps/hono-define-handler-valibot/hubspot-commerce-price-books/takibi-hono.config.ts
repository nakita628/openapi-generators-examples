import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Commerce Price Books 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/c370a675f56cff72113edf3c4e62fc4db079317a/PublicApiSpecs/Commerce/Price%20Books/Rollouts/310989/2026-09/priceBooks.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Commerce/Price%20Books/Rollouts/310989/2026-09/priceBooks.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
