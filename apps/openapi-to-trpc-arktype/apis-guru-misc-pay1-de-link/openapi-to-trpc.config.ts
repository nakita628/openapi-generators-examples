import { defineConfig } from 'openapi-to-trpc'

// PAYONE Link API v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/pay1.de/link/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/pay1.de/link/v1/openapi.yaml', schema: 'arktype' })
