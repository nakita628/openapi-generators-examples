import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Platform API 1.1.1, official OpenAPI spec:
  // https://github.com/ably/open-specs/blob/98111bb20075c1beba3b66412d0c7791cbd0f168/definitions/platform-v1.yaml
  input: 'https://raw.githubusercontent.com/ably/open-specs/main/definitions/platform-v1.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
