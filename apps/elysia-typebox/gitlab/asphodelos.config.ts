import { defineConfig } from 'asphodelos'

export default defineConfig({
  // GitLab REST API 19.7, official OpenAPI spec:
  // https://gitlab.com/gitlab-org/gitlab/-/blob/62176ddfe68402d99ff8ae3ae107c7fe2838e8ea/doc/api/openapi/openapi_v3.yaml
  input: 'https://gitlab.com/gitlab-org/gitlab/-/raw/master/doc/api/openapi/openapi_v3.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
