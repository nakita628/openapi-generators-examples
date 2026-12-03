import { defineConfig } from 'takibi-hono/config'

// AWS DataSync 2018-11-09, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/datasync/2018-11-09/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/datasync/2018-11-09/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
