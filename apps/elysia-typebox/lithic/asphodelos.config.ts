import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Lithic Developer API 1.0.0, official OpenAPI spec:
  // https://github.com/lithic-com/lithic-openapi/blob/c2243912e9b99f2fb94c194ca4fb426d40b4f582/lithic-openapi.yml
  input: 'https://raw.githubusercontent.com/lithic-com/lithic-openapi/main/lithic-openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
