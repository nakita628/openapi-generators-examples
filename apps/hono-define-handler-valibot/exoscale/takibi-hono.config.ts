import { defineConfig } from 'takibi-hono/config'

// Exoscale API 2.0.0, official OpenAPI spec:
// https://openapi-v2.exoscale.com/source.json
export default defineConfig({ input: 'https://openapi-v2.exoscale.com/source.json', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
