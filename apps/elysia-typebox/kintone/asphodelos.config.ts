import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Kintone REST API 2026.11.26, official OpenAPI spec:
  // https://github.com/kintone/openapi-spec/blob/cf2f9c9cc8245f11bffce786ddeb98be7fc588d9/openapi.yaml
  input: 'https://raw.githubusercontent.com/kintone/openapi-spec/main/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
