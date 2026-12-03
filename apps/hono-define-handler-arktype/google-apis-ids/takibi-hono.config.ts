import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud IDS API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/googleapis.com/ids/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/googleapis.com/ids/v1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
