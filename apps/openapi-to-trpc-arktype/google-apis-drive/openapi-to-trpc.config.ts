import { defineConfig } from 'openapi-to-trpc'

// Drive API v3, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/drive/v3/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/drive/v3/openapi.yaml', schema: 'arktype' })
