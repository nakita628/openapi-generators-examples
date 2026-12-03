import { defineConfig } from 'asphodelos'

export default defineConfig({
  // TeamPass REST API 1, official OpenAPI spec:
  // https://github.com/nilsteampassnet/TeamPass/blob/c4f89c06f792aa996605fd1ea2af29ec7ed143ea/app/api/openapi.json
  input: 'https://raw.githubusercontent.com/nilsteampassnet/TeamPass/master/app/api/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
