import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Apify API v2-2026-11-18T151559Z, official OpenAPI spec:
  // https://github.com/apify/apify-docs/blob/92947be2d98ec1fe71ab7d131810c0620dddb251/apify-api/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/apify/apify-docs/master/apify-api/openapi/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
