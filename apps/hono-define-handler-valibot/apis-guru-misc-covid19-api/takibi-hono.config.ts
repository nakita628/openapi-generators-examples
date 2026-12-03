import { defineConfig } from 'takibi-hono/config'

// COVID-19 data API 1.2.6, official OpenAPI spec:
// https://api.apis.guru/v2/specs/covid19-api.com/1.2.6/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/covid19-api.com/1.2.6/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
