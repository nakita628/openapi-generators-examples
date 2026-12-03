import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Prowlarr 1.0.0, official OpenAPI spec:
  // https://github.com/Prowlarr/Prowlarr/blob/7f0f5c68177f075ed83d9347965f0187ea9f5a26/src/Prowlarr.Api.V1/openapi.json
  input: 'https://raw.githubusercontent.com/Prowlarr/Prowlarr/develop/src/Prowlarr.Api.V1/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
