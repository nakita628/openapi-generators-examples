import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Box Platform API 2026.0, official OpenAPI spec:
  // https://github.com/box/box-openapi/blob/6bacaf55a34eee0000635ae3f03b02248f3cec58/openapi/openapi-v2026.0.json
  input: 'https://raw.githubusercontent.com/box/box-openapi/main/openapi/openapi-v2026.0.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
