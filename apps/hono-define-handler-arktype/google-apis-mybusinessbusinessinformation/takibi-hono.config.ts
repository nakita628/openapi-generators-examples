import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // My Business Business Information API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/mybusinessbusinessinformation/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/mybusinessbusinessinformation/v1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
