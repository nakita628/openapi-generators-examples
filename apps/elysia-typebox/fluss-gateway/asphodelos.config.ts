import { defineConfig } from 'asphodelos'

export default defineConfig({
  // fluss-gateway 1.1.0-SNAPSHOT, official OpenAPI spec:
  // https://github.com/apache/fluss/blob/9ae83ae574dd796f2a48ed5a0b30506bc6beddf5/fluss-gateway/openapi.yaml
  input: 'https://raw.githubusercontent.com/apache/fluss/main/fluss-gateway/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
