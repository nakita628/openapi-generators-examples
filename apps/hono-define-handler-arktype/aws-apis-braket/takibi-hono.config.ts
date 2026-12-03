import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Braket 2019-09-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/braket/2019-09-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/braket/2019-09-01/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
