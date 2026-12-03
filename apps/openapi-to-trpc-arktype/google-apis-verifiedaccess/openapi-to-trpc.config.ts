import { defineConfig } from 'openapi-to-trpc'

// Chrome Verified Access API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/verifiedaccess/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/verifiedaccess/v2/openapi.yaml', schema: 'arktype' })
