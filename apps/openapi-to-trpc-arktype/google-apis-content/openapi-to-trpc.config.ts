import { defineConfig } from 'openapi-to-trpc'

// Content API for Shopping v2.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/content/v2.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/content/v2.1/openapi.yaml', schema: 'arktype' })
