import { defineConfig } from 'takibi-hono/config'

// Amazon Lookout for Equipment 2020-12-15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/lookoutequipment/2020-12-15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/lookoutequipment/2020-12-15/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
