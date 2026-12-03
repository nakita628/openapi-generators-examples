import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Exa Public API 2.0.0, official OpenAPI spec:
  // https://github.com/exa-labs/openapi-spec/blob/ebdf275f7272274a8d8592d62c80f7dd0196e6aa/exa-openapi-spec.yaml
  input: 'https://raw.githubusercontent.com/exa-labs/openapi-spec/master/exa-openapi-spec.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
