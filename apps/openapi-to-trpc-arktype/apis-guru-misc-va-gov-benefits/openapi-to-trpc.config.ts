import { defineConfig } from 'openapi-to-trpc'

// Benefits Intake 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/va.gov/benefits/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/va.gov/benefits/1.0.0/openapi.yaml', schema: 'arktype' })
