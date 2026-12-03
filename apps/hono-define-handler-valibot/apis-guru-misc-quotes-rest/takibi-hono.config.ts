import { defineConfig } from 'takibi-hono/config'

// They Said So Quotes API 3.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/quotes.rest/3.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/quotes.rest/3.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
