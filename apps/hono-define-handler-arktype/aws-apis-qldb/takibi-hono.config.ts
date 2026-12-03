import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon QLDB 2019-01-02, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/qldb/2019-01-02/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/qldb/2019-01-02/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
