import { defineConfig } from 'takibi-hono/config'

// API iSendPro 1.1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/isendpro.com/1.1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/isendpro.com/1.1.1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
