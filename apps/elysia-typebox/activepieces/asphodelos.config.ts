import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Activepieces Documentation 0.0.0, official OpenAPI spec:
  // https://github.com/activepieces/activepieces/blob/255b9cda6eda9ab1cc30936c1328f43978eecebd/docs/openapi.json
  input: 'https://raw.githubusercontent.com/activepieces/activepieces/main/docs/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
