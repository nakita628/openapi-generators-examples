import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Conjur 5.3.2, official OpenAPI spec:
  // https://github.com/cyberark/conjur-openapi-spec/blob/90442c4db65695666f1c5545824c76968c5a7339/spec/openapi.yml
  input: 'https://raw.githubusercontent.com/cyberark/conjur-openapi-spec/main/spec/openapi.yml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
