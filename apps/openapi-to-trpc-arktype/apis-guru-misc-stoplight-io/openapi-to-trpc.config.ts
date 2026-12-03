import { defineConfig } from 'openapi-to-trpc'

// Stoplight api-v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/stoplight.io/api-v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/stoplight.io/api-v1/openapi.yaml', schema: 'arktype' })
