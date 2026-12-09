import { defineConfig } from 'asphodelos'

export default defineConfig({
  // The Mercure protocol 1.0.0, official OpenAPI spec:
  // https://github.com/dunglas/mercure/blob/80fd031c56f123077975ed4e1bad74d675c2f1aa/spec/openapi.yaml
  input: 'https://raw.githubusercontent.com/dunglas/mercure/main/spec/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
