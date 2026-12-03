import { defineConfig } from 'asphodelos'

export default defineConfig({
  // dbt Cloud API v3 3.0.0, official OpenAPI spec:
  // https://github.com/dbt-labs/dbt-cloud-openapi-spec/blob/20cc82ee389660bcb27bdf1c10b467b68bf065fc/openapi-v3.yaml
  input: 'https://raw.githubusercontent.com/dbt-labs/dbt-cloud-openapi-spec/master/openapi-v3.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
