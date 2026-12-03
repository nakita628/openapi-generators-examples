import { defineConfig } from 'asphodelos'

export default defineConfig({
  // LanceDB REST API 1.0.0, official OpenAPI spec:
  // https://github.com/lancedb/lancedb/blob/9b3398e31b6b1a64a4db527a6d286baba2f09d65/docs/openapi.yml
  input: 'https://raw.githubusercontent.com/lancedb/lancedb/main/docs/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
