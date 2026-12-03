import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Airflow API 2, official OpenAPI spec:
  // https://github.com/apache/airflow/blob/eb230bd565a7ff66ed4e2e775b85c8144b5ebedd/airflow-core/src/airflow/api_fastapi/core_api/openapi/v2-rest-api-generated.yaml
  input: 'https://raw.githubusercontent.com/apache/airflow/main/airflow-core/src/airflow/api_fastapi/core_api/openapi/v2-rest-api-generated.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
