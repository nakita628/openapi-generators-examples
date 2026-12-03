import { defineConfig } from 'takibi-hono/config'

// Interzoid Convert Currency Rate API 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/interzoid.com/convertcurrency/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/interzoid.com/convertcurrency/1.0.0/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
