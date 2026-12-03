import { defineConfig } from 'openapi-to-trpc'

// httpbin.org 0.9.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml', schema: 'arktype' })
