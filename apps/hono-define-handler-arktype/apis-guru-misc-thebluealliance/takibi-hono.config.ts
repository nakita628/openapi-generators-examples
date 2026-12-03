import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // The Blue Alliance API v3 3.8.2, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/thebluealliance.com/3.8.2/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/thebluealliance.com/3.8.2/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
