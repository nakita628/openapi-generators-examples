import { defineConfig } from 'asphodelos'

export default defineConfig({
  // QuickPizza API 1.0.0, official OpenAPI spec:
  // https://github.com/grafana/quickpizza/blob/68840258987c81f494f0d8f32d71d5b493eb826f/quickpizza-openapi.yaml
  input: 'https://raw.githubusercontent.com/grafana/quickpizza/main/quickpizza-openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
