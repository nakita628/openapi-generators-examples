import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Karakeep API 1.0.0, official OpenAPI spec:
  // https://github.com/karakeep-app/karakeep/blob/c95ec8a7264289e7fd021a286f4ffb109bf689fd/packages/open-api/karakeep-openapi-spec.json
  input: 'https://raw.githubusercontent.com/karakeep-app/karakeep/main/packages/open-api/karakeep-openapi-spec.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
