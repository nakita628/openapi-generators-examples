import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Outline API 0.1.0, official OpenAPI spec:
  // https://github.com/outline/openapi/blob/ca203eeef604f499bf3f91df61d04c156eac884c/spec3.yml
  input: 'https://raw.githubusercontent.com/outline/openapi/main/spec3.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
