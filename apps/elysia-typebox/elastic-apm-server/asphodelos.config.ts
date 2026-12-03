import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Observability Intake APIs 0.1, official OpenAPI spec:
  // https://github.com/elastic/apm-server/blob/608bafa75d66e7c2df81481c5ea65dfd943e9c1b/docs/spec/openapi/bundled.yaml
  input: 'https://raw.githubusercontent.com/elastic/apm-server/main/docs/spec/openapi/bundled.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
