import { defineConfig } from 'asphodelos'

export default defineConfig({
  // GA4GH Tool Discovery API 2.1.0, official OpenAPI spec:
  // https://github.com/ga4gh/tool-registry-service-schemas/blob/d13ae5b7695a31ffe191fbde1ea538f85212663a/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/ga4gh/tool-registry-service-schemas/develop/openapi/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
