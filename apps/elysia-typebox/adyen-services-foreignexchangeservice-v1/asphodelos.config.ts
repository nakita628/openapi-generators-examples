import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Foreign Exchange API 1, official OpenAPI spec:
  // https://github.com/Adyen/adyen-openapi/blob/338426462e95b719302f26a1a354cab9a884c0f7/json/ForeignExchangeService-v1.json
  input: 'https://raw.githubusercontent.com/Adyen/adyen-openapi/main/json/ForeignExchangeService-v1.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
