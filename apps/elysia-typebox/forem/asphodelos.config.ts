import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Forem API V1 1.0.0, official OpenAPI spec:
  // https://github.com/forem/forem/blob/93d6d964d1c7554f93bd4bc165687b8225a8b9fb/swagger/v1/api_v1.json
  input: 'https://raw.githubusercontent.com/forem/forem/main/swagger/v1/api_v1.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
