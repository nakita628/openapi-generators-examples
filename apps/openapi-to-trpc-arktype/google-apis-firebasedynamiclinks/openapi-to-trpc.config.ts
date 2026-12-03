import { defineConfig } from 'openapi-to-trpc'

// Firebase Dynamic Links API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/firebasedynamiclinks/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/firebasedynamiclinks/v1/openapi.yaml', schema: 'arktype' })
