import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Keycloak Admin REST API 1.0, official OpenAPI spec:
  // https://www.keycloak.org/docs-api/latest/rest-api/openapi.yaml
  input: 'https://www.keycloak.org/docs-api/latest/rest-api/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
