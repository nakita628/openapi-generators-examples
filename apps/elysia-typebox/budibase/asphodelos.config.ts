import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Budibase API 3.3.0, official OpenAPI spec:
  // https://github.com/Budibase/budibase/blob/a42d63929dec8f1e5b02f2face726ff63cbe031e/packages/server/specs/openapi.yaml
  input: 'https://raw.githubusercontent.com/Budibase/budibase/master/packages/server/specs/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
