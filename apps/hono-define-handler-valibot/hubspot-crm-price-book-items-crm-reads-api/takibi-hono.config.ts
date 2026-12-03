import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CRM Price Book Items Crm Reads Api 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/0b30110742c9a871dc9d9e9dfc1e9254764ebedf/PublicApiSpecs/CRM/Price%20Book%20Items%20Crm%20Reads%20Api/Rollouts/310989/2026-09/priceBookItemsCrmReadsApi.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Price%20Book%20Items%20Crm%20Reads%20Api/Rollouts/310989/2026-09/priceBookItemsCrmReadsApi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
