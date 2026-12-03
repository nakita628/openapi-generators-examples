import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Owncast APIs 0.2.4, official OpenAPI spec:
  // https://github.com/owncast/owncast/blob/b8e5c4b019f7fb7d264df0c140a4ea439e93ef50/openapi.yaml
  input: 'https://raw.githubusercontent.com/owncast/owncast/develop/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
