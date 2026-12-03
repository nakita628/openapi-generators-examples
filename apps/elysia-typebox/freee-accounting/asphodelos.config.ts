import { defineConfig } from 'asphodelos'

export default defineConfig({
  // freee会計 API v1.0, official OpenAPI spec:
  // https://github.com/freee/freee-api-schema/blob/0f61528c2dceb5c14e4fb84f0fa377550da0156d/v2020_06_15/open-api-3/api-schema.json
  input: 'https://raw.githubusercontent.com/freee/freee-api-schema/master/v2020_06_15/open-api-3/api-schema.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
