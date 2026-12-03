import { defineConfig } from 'takibi-hono/config'

// API 2020-08-10_6-22, official OpenAPI spec:
// https://api.apis.guru/v2/specs/tl-api.azurewebsites.net/2020-08-10_6-22/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/tl-api.azurewebsites.net/2020-08-10_6-22/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
