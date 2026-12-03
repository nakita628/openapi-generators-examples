import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Import/Export 2010-06-01, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/importexport/2010-06-01/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/importexport/2010-06-01/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
