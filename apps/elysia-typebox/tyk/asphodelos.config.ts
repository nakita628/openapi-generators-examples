import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Tyk Gateway API 5.16.0, official OpenAPI spec:
  // https://github.com/TykTechnologies/tyk/blob/511797f3400d17a021a2e107a8a43e56704abf8e/swagger.yml
  input: 'https://raw.githubusercontent.com/TykTechnologies/tyk/master/swagger.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
