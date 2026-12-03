import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Immich 3.4.0-rc.0, official OpenAPI spec:
  // https://github.com/immich-app/immich/blob/91d4ccc1ab7b832529d7853998e07999575ab4c8/open-api/immich-openapi-specs.json
  input: 'https://raw.githubusercontent.com/immich-app/immich/main/open-api/immich-openapi-specs.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
