import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Dr. Babasaheb Ambedkar Research & Training Institute, Maharashtra 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/barti/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/barti/3.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
