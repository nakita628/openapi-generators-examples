import { defineConfig } from 'asphodelos'

export default defineConfig({
  // The Jira Cloud platform REST API 1001.0.0-SNAPSHOT-680c8d018c8a274339997f5170ef519aaef5a745, official OpenAPI spec:
  // https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json
  input: 'https://developer.atlassian.com/cloud/jira/platform/swagger-v3.v3.json',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
