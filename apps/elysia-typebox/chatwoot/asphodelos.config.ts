import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Chatwoot 1.1.0, official OpenAPI spec:
  // https://github.com/chatwoot/chatwoot/blob/1d5c836c8fb5f4b53904677864bc9dea8f416222/swagger/swagger.json
  input: 'https://raw.githubusercontent.com/chatwoot/chatwoot/develop/swagger/swagger.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
