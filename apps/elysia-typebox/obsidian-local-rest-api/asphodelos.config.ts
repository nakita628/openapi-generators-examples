import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Local REST API for Obsidian 1.0, official OpenAPI spec:
  // https://github.com/coddingtonbear/obsidian-local-rest-api/blob/ef36bf3a7ec4a05a728e4e474d5a448c3aa33c0d/docs/openapi.yaml
  input: 'https://raw.githubusercontent.com/coddingtonbear/obsidian-local-rest-api/main/docs/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
