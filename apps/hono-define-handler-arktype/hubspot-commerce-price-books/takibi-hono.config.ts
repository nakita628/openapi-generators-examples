import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Commerce Price Books 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/Commerce/Price%20Books/Rollouts/310989/2026-09/priceBooks.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/Commerce/Price%20Books/Rollouts/310989/2026-09/priceBooks.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
