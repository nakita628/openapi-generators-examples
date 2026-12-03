import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // College Football Data API 4.4.12, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/collegefootballdata.com/4.4.12/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/collegefootballdata.com/4.4.12/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
