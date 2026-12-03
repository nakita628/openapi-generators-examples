import { defineConfig } from 'asphodelos'

export default defineConfig({
  // HTTP Bridge API Reference 0.1.0, official OpenAPI spec:
  // https://github.com/strimzi/strimzi-kafka-bridge/blob/cec372d25aa8ef80c11890763c6a6846864f8af5/src/main/resources/openapi.json
  input: 'https://raw.githubusercontent.com/strimzi/strimzi-kafka-bridge/main/src/main/resources/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
