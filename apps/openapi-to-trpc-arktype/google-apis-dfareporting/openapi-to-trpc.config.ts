import { defineConfig } from 'openapi-to-trpc'

// Campaign Manager 360 API v3.4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/dfareporting/v3.4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/dfareporting/v3.4/openapi.yaml', schema: 'arktype' })
