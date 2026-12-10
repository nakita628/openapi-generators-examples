import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Navidrome API 1.0.0, official OpenAPI spec:
  // https://github.com/navidrome/navidrome/blob/8b602e895d2a0e20dbcd8ce9c1fb08e1c7aad662/api/bundled/openapi.yaml
  input: 'https://raw.githubusercontent.com/navidrome/navidrome/master/api/bundled/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
