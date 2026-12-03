import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Libre Graph API v1.0.4, official OpenAPI spec:
  // https://github.com/owncloud/libre-graph-api/blob/d42b2868f6b7afec9b7e4f9f2cc5e55c8646cd0a/api/openapi-spec/v1.0.yaml
  input: 'https://raw.githubusercontent.com/owncloud/libre-graph-api/main/api/openapi-spec/v1.0.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
