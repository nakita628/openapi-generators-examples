import { defineConfig } from 'takibi-hono/config'

// Velo Payments APIs 2.34.63, official OpenAPI spec:
// https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/velopayments.com/2.34.63/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
