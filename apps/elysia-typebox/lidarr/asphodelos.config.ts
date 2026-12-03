import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Lidarr 1.0.0, official OpenAPI spec:
  // https://github.com/Lidarr/Lidarr/blob/fddd87f9a2eef3d5abfc6173d62cae15e41926ba/src/Lidarr.Api.V1/openapi.json
  input: 'https://raw.githubusercontent.com/Lidarr/Lidarr/develop/src/Lidarr.Api.V1/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
