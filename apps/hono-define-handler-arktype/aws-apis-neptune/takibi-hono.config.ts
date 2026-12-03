import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Neptune 2014-10-31, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/neptune/2014-10-31/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/neptune/2014-10-31/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
