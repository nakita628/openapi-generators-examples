import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Trigger.dev API 1.0.0, official OpenAPI spec:
  // https://github.com/triggerdotdev/trigger.dev/blob/17de59a7274a83e25a28103c5758d77bc7490f20/docs/openapi.yml
  input: 'https://raw.githubusercontent.com/triggerdotdev/trigger.dev/main/docs/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
