import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Application Migration Service 2020-02-26, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/mgn/2020-02-26/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/mgn/2020-02-26/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
