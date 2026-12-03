import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Windmill API 1.895.0, official OpenAPI spec:
  // https://github.com/windmill-labs/windmill/blob/0ab0635b16e2e829755c441a4b3ca6ad2feeebbd/backend/windmill-api/openapi.yaml
  input: 'https://raw.githubusercontent.com/windmill-labs/windmill/main/backend/windmill-api/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
