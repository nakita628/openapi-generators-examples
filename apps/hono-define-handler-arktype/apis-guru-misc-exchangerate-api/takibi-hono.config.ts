import { defineConfig } from 'takibi-hono/config'

// ExchangeRate-API 4, official OpenAPI spec:
// https://api.apis.guru/v2/specs/exchangerate-api.com/4/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/exchangerate-api.com/4/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
