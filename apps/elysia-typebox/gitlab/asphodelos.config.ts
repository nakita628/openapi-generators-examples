import { defineConfig } from 'asphodelos'

// GitLab REST API 19.7, official OpenAPI spec:
// https://gitlab.com/gitlab-org/gitlab/-/blob/8d5a8b2b0e446a15789dfbe06544b93c63e83a64/doc/api/openapi/openapi_v3.yaml
export default defineConfig({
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
