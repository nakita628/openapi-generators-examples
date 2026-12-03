import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Grocy REST API xxx, official OpenAPI spec:
  // https://github.com/grocy/grocy/blob/9c5de03ff3a9dbbc010f11a58a1ea088d93004f1/grocy.openapi.json
  input: 'https://raw.githubusercontent.com/grocy/grocy/master/grocy.openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
