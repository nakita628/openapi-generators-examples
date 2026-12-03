import { defineConfig } from 'openapi-to-trpc'

// Orbit API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/orbit.love/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/orbit.love/v1/openapi.yaml', schema: 'arktype' })
