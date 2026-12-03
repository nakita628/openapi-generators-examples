import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS MediaConnect 2018-11-14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mediaconnect/2018-11-14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mediaconnect/2018-11-14/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
