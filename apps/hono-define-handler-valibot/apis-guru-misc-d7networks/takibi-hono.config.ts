import { defineConfig } from 'takibi-hono/config'

// D7SMS 1.0.2, official OpenAPI spec:
// https://api.apis.guru/v2/specs/d7networks.com/1.0.2/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/d7networks.com/1.0.2/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
