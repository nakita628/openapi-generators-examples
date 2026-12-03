import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Stoat API 0.16.0, official OpenAPI spec:
  // https://github.com/stoatchat/javascript-client-api/blob/a7a62830a760606818bc0acc62b28ab348c0d81b/OpenAPI.json
  input: 'https://raw.githubusercontent.com/stoatchat/javascript-client-api/main/OpenAPI.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
