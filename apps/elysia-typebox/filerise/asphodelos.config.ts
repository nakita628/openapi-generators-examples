import { defineConfig } from 'asphodelos'

export default defineConfig({
  // FileRise API 3.3.2, official OpenAPI spec:
  // https://github.com/error311/FileRise/blob/824af0f472534e49b23b085144773a5ee5fa67d4/openapi.json.dist
  input: 'https://raw.githubusercontent.com/error311/FileRise/master/openapi.json.dist',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
