import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // WorkBC Job Posting API 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/gov.bc.ca/jobposting/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/gov.bc.ca/jobposting/1.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
