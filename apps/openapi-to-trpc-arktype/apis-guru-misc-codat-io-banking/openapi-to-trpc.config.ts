import { defineConfig } from 'openapi-to-trpc'

// Banking API 2.1.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/codat.io/banking/2.1.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/codat.io/banking/2.1.0/openapi.yaml', schema: 'arktype' })
