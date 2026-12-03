import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Shield 2016-06-02, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/shield/2016-06-02/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/shield/2016-06-02/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
