import { defineConfig } from 'openapi-to-trpc'

// IBANAPI OpenApi Documentation 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/ibanapi.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/ibanapi.com/1.0.0/openapi.yaml', schema: 'arktype' })
