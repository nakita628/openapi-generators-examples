import { defineConfig } from 'openapi-to-trpc'

// Files.com API 0.0.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/files.com/0.0.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/files.com/0.0.1/openapi.yaml', schema: 'arktype' })
