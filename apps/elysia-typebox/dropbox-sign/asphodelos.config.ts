import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Dropbox Sign API 3.0.0, official OpenAPI spec:
  // https://github.com/hellosign/hellosign-openapi/blob/3479041f4d245a187a093fca029ec99eb54a2b63/openapi-fern.yaml
  input: 'https://raw.githubusercontent.com/hellosign/hellosign-openapi/main/openapi-fern.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
