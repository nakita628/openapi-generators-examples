import { defineConfig } from 'asphodelos'

export default defineConfig({
  // 0.0.1, official OpenAPI spec:
  // https://github.com/temporalio/api/blob/8e0453c3a17693d7abb78853c3ccccf0c632e782/openapi/openapiv3.yaml
  input: 'https://raw.githubusercontent.com/temporalio/api/master/openapi/openapiv3.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
