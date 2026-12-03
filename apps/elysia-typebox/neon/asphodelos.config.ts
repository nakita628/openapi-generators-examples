import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Neon API v2, official OpenAPI spec:
  // https://github.com/neondatabase/neon-api-python/blob/07bbe9a208a9b998757c4bd3b797df94b0dcb56f/v2.json
  input: 'https://raw.githubusercontent.com/neondatabase/neon-api-python/main/v2.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
