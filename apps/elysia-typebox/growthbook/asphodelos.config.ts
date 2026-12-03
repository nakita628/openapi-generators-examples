import { defineConfig } from 'asphodelos'

export default defineConfig({
  // GrowthBook REST API 5.2.0, official OpenAPI spec:
  // https://github.com/growthbook/growthbook/blob/4f5fb5581a5a499640ae0ecaa74b77588995d852/packages/back-end/generated/spec.yaml
  input: 'https://raw.githubusercontent.com/growthbook/growthbook/main/packages/back-end/generated/spec.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
