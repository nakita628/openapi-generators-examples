import { defineConfig } from 'openapi-to-trpc'

// Manufacturer Center API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/manufacturers/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/manufacturers/v1/openapi.yaml', schema: 'arktype' })
