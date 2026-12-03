import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Superset v1, official OpenAPI spec:
  // https://github.com/apache/superset/blob/41f1a8260d85c1f91e1ae09c957d4161f6822e82/docs/static/resources/openapi.json
  input: 'https://raw.githubusercontent.com/apache/superset/master/docs/static/resources/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
