import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon GameLift 2015-10-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/gamelift/2015-10-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/gamelift/2015-10-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
