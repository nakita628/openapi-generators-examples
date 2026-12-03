import { defineConfig } from 'openapi-to-trpc'

// Paylocity API 2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/paylocity.com/2/openapi.yaml', schema: 'arktype' })
