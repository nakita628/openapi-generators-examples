import { defineConfig } from 'asphodelos'

export default defineConfig({
  // 0.0.1, official OpenAPI spec:
  // https://github.com/usememos/memos/blob/d7c8b6703e101a4eb9a7cc1091adebf7024a26de/proto/gen/openapi.yaml
  input: 'https://raw.githubusercontent.com/usememos/memos/main/proto/gen/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
