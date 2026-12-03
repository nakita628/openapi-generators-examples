import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Riot API f11a6ec7a4e117eac0a1997e9bda89bd6a5d52bf, official OpenAPI spec:
  // https://github.com/MingweiSamuel/riotapi-schema/blob/b3fdd3f814fa15f97dc4e3b84de64aa7fa9c454b/openapi-3.0.0.json
  input: 'https://raw.githubusercontent.com/MingweiSamuel/riotapi-schema/gh-pages/openapi-3.0.0.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
