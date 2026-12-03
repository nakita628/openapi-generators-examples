import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS RoboMaker 2018-06-29, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/robomaker/2018-06-29/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/robomaker/2018-06-29/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
