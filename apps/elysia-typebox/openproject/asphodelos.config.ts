import { defineConfig } from 'asphodelos'

export default defineConfig({
  // OpenProject API V3 (Stable) 3, official OpenAPI spec:
  // https://github.com/opf/openproject/blob/4fc39c1579ebbefdd4c1fe1f34c2aff9292c789a/docs/api/apiv3/openapi-spec.yml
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
