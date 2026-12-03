import { defineConfig } from 'openapi-to-trpc'

// Motor Vehicle Department, Odisha 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/transportod/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/transportod/3.0.0/openapi.yaml', schema: 'arktype' })
