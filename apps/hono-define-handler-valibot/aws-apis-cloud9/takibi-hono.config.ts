import { defineConfig } from 'takibi-hono/config'

// AWS Cloud9 2017-09-23, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/cloud9/2017-09-23/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/cloud9/2017-09-23/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
