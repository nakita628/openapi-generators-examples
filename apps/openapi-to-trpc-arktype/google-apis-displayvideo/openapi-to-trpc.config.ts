import { defineConfig } from 'openapi-to-trpc'

// Display & Video 360 API v2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/googleapis.com/displayvideo/v2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/googleapis.com/displayvideo/v2/openapi.yaml', schema: 'arktype' })
