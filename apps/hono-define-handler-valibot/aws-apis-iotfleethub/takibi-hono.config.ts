import { defineConfig } from 'takibi-hono/config'

// AWS IoT Fleet Hub 2020-11-03, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/iotfleethub/2020-11-03/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/iotfleethub/2020-11-03/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
