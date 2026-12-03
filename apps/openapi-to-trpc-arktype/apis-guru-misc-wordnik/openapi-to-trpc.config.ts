import { defineConfig } from 'openapi-to-trpc'

// Wordnik 4.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/wordnik.com/4.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/wordnik.com/4.0/openapi.yaml', schema: 'arktype' })
