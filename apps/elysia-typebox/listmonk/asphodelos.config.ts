import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Listmonk 1.0.0, official OpenAPI spec:
  // https://github.com/knadh/listmonk/blob/14035ecb4d7381cfe8c02338d284e1c8f86fcde2/docs/swagger/collections.yaml
  input: 'https://raw.githubusercontent.com/knadh/listmonk/master/docs/swagger/collections.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
