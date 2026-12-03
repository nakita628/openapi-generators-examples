import { defineConfig } from 'openapi-to-trpc'

// Urlbox API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/urlbox.io/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/urlbox.io/v1/openapi.yaml', schema: 'arktype' })
