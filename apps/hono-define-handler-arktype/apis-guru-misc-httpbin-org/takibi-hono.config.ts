import { defineConfig } from 'takibi-hono/config'

// httpbin.org 0.9.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/httpbin.org/0.9.2/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
