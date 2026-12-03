import { defineConfig } from 'openapi-to-trpc'

// Big Red Cloud API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/bigredcloud.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/bigredcloud.com/v1/openapi.yaml', schema: 'arktype' })
