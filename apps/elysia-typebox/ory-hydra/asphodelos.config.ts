import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Ory Hydra API, official OpenAPI spec:
  // https://github.com/ory/hydra/blob/4174065ffb052799890f7480f5360a877a67ffc1/spec/api.json
  input: 'https://raw.githubusercontent.com/ory/hydra/master/spec/api.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
