import { defineConfig } from 'takibi-hono/config'

// AWS Ground Station 2019-05-23, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/groundstation/2019-05-23/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/groundstation/2019-05-23/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
