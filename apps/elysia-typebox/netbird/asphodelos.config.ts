import { defineConfig } from 'asphodelos'

export default defineConfig({
  // NetBird REST API 0.0.1, official OpenAPI spec:
  // https://github.com/netbirdio/netbird/blob/6219d955fd11fdb065929cc61252f5f6f0b84ff0/shared/management/http/api/openapi.yml
  input: 'https://raw.githubusercontent.com/netbirdio/netbird/main/shared/management/http/api/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
