import { defineConfig } from 'openapi-to-trpc'

// Airflow API (Stable) 2.5.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apache.org/airflow/2.5.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apache.org/airflow/2.5.1/openapi.yaml', schema: 'arktype' })
