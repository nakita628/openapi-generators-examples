import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Cloud Map 2017-03-14, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/servicediscovery/2017-03-14/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/servicediscovery/2017-03-14/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
