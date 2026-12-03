import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Airbyte Configuration API 1.0.0, official OpenAPI spec:
  // https://github.com/airbytehq/airbyte-platform/blob/63d665f6442d2b821fe3ed2a33b209c1b4132da3/airbyte-api/server-api/src/main/openapi/config.yaml
  input: 'https://raw.githubusercontent.com/airbytehq/airbyte-platform/main/airbyte-api/server-api/src/main/openapi/config.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
