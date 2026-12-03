import { defineConfig } from 'asphodelos'

export default defineConfig({
  // whoami API 1.0.0, official OpenAPI spec:
  // https://github.com/traefik/whoami/blob/1ce75d01b6978863647da42557a707a479da3a51/openapi.yaml
  input: 'https://raw.githubusercontent.com/traefik/whoami/master/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
