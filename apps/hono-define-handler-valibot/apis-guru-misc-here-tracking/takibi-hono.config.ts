import { defineConfig } from 'takibi-hono/config'

// HERE Tracking 2.1.191, official OpenAPI spec:
// https://api.apis.guru/v2/specs/here.com/tracking/2.1.191/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/here.com/tracking/2.1.191/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
