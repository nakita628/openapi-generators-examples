import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Ory Keto API, official OpenAPI spec:
  // https://github.com/ory/keto/blob/f50b4892b31d01d736720c7ec358db9a1bd3e724/spec/api.json
  input: 'https://raw.githubusercontent.com/ory/keto/master/spec/api.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
