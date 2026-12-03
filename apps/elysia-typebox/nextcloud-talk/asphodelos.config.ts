import { defineConfig } from 'asphodelos'

export default defineConfig({
  // spreed-full 0.0.1, official OpenAPI spec:
  // https://github.com/nextcloud/spreed/blob/49e3dd4532ca53d9de15f31f23e33b2abb395954/openapi-full.json
  input: 'https://raw.githubusercontent.com/nextcloud/spreed/main/openapi-full.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
