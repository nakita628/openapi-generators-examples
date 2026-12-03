import { defineConfig } from 'takibi-hono/config'

// NetBox API 2.8, official OpenAPI spec:
// https://api.apis.guru/v2/specs/netboxdemo.com/2.8/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/netboxdemo.com/2.8/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
