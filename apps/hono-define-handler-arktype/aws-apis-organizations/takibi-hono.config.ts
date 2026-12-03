import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Organizations 2016-11-28, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/organizations/2016-11-28/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/organizations/2016-11-28/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
