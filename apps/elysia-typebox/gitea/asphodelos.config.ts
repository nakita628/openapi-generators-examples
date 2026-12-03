import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Gitea API 0.0.0+GITEA-API-APP-VERSION, official OpenAPI spec:
  // https://github.com/go-gitea/gitea/blob/6775931eb49ef533ac767ab10bf914d0119e4908/templates/swagger/v1-openapi3.generated.json
  input: 'https://raw.githubusercontent.com/go-gitea/gitea/main/templates/swagger/v1-openapi3.generated.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
