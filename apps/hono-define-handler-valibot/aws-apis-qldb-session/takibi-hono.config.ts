import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon QLDB Session 2019-07-11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/qldb-session/2019-07-11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/qldb-session/2019-07-11/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
