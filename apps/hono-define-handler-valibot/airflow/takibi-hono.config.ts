import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Airflow API 2, official OpenAPI spec:
  // https://github.com/apache/airflow/blob/eb230bd565a7ff66ed4e2e775b85c8144b5ebedd/airflow-core/src/airflow/api_fastapi/core_api/openapi/v2-rest-api-generated.yaml
  input: 'https://raw.githubusercontent.com/apache/airflow/main/airflow-core/src/airflow/api_fastapi/core_api/openapi/v2-rest-api-generated.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
