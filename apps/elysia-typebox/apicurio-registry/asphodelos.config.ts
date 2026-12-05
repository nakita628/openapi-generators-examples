import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Apicurio Registry API [v2] 2.6.x, official OpenAPI spec:
  // https://github.com/Apicurio/apicurio-registry/blob/ba838529f7dc6543c4422bb3f30dca1c79ec011b/app/src/main/resources-unfiltered/META-INF/resources/api-specifications/registry/v2/openapi.json
  input: 'https://raw.githubusercontent.com/Apicurio/apicurio-registry/main/app/src/main/resources-unfiltered/META-INF/resources/api-specifications/registry/v2/openapi.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
