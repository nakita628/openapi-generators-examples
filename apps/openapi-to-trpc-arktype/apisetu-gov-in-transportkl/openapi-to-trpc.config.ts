import { defineConfig } from 'openapi-to-trpc'

// Motor Vehicle Department, Kerala 3.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/apisetu.gov.in/transportkl/3.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/transportkl/3.0.0/openapi.yaml', schema: 'arktype' })
