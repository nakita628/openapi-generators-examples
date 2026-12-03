import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Interactive documentation for your Premium plan v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/meteosource.com/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/meteosource.com/v1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
