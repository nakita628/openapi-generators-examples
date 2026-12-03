import { defineConfig } from 'asphodelos'

export default defineConfig({
  // E2B API 0.1.0, official OpenAPI spec:
  // https://github.com/e2b-dev/E2B/blob/409068c865cdbc38c968088f6a274d1421b712c2/spec/openapi.yml
  input: 'https://raw.githubusercontent.com/e2b-dev/E2B/main/spec/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
