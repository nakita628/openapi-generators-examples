import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // House of Commons Oral and Written Questions API v1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/parliament.uk/oralquestions/v1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/parliament.uk/oralquestions/v1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
