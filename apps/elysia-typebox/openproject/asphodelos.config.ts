import { defineConfig } from 'asphodelos'

export default defineConfig({
  // OpenProject API V3 (Stable) 3, official OpenAPI spec:
  // https://github.com/opf/openproject/blob/115de13bc49295c82047b4d66bea37722919959f/docs/api/apiv3/openapi-spec.yml
  input: 'https://raw.githubusercontent.com/opf/openproject/dev/docs/api/apiv3/openapi-spec.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
