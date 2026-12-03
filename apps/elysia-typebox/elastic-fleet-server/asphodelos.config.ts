import { defineConfig } from 'asphodelos'

export default defineConfig({
  // fleet-server API 0000-00-00, official OpenAPI spec:
  // https://github.com/elastic/fleet-server/blob/ede03ba3bf59c7951a672769387f537e905a4c3e/model/openapi.yml
  input: 'https://raw.githubusercontent.com/elastic/fleet-server/main/model/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
