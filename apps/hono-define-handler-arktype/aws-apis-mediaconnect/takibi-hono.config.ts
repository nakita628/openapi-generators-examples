import { defineConfig } from 'takibi-hono/config'

// AWS MediaConnect 2018-11-14, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mediaconnect/2018-11-14/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediaconnect/2018-11-14/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
