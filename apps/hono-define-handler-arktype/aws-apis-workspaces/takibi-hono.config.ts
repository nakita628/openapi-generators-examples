import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon WorkSpaces 2015-04-08, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/workspaces/2015-04-08/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/workspaces/2015-04-08/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
