import { defineConfig } from 'asphodelos'

export default defineConfig({
  // CRM Price Books Crm Reads Api 2026-09, official OpenAPI spec:
  // https://github.com/HubSpot/HubSpot-public-api-spec-collection/blob/f5e8fac018f39aaf987315e15a4f4071b066dc5b/PublicApiSpecs/CRM/Price%20Books%20Crm%20Reads%20Api/Rollouts/310989/2026-09/priceBooksCrmReadsApi.json
  input: 'https://raw.githubusercontent.com/HubSpot/HubSpot-public-api-spec-collection/main/PublicApiSpecs/CRM/Price%20Books%20Crm%20Reads%20Api/Rollouts/310989/2026-09/priceBooksCrmReadsApi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
