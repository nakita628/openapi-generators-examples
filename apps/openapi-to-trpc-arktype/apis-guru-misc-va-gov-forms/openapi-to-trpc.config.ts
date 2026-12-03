import { defineConfig } from 'openapi-to-trpc'

// VA Forms 0.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/va.gov/forms/0.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/va.gov/forms/0.0.0/openapi.yaml', schema: 'arktype' })
