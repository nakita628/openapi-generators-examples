import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Merchant API 2024-09-01, official OpenAPI spec:
  // https://github.com/revolut-engineering/revolut-openapi/blob/b3e6483c59484704495b61146789443fca5f9655/yaml/merchant-2024-09-01.yaml
  input: 'https://raw.githubusercontent.com/revolut-engineering/revolut-openapi/master/yaml/merchant-2024-09-01.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
