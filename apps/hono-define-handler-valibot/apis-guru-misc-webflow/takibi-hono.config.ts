import { defineConfig } from 'takibi-hono/config'

// Lucidtech API 2023-03-01T16:45:37Z, official OpenAPI spec:
// https://api.apis.guru/v2/specs/webflow.com/2023-03-01T164537Z/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/webflow.com/2023-03-01T164537Z/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
