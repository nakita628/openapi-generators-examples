import { defineConfig } from 'takibi-hono/config'

// AWS MediaTailor 2018-04-23, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mediatailor/2018-04-23/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediatailor/2018-04-23/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
