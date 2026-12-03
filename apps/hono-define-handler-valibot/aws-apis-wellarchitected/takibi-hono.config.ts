import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Well-Architected Tool 2020-03-31, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/wellarchitected/2020-03-31/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/wellarchitected/2020-03-31/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
