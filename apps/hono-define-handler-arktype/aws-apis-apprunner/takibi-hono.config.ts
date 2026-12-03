import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS App Runner 2020-05-15, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/apprunner/2020-05-15/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/apprunner/2020-05-15/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
