import { defineConfig } from 'takibi-hono/config'

// Crediwatch's Covid APIs 1.3.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/crediwatch.com/covid19/1.3.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/crediwatch.com/covid19/1.3.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
