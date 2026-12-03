import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // PTV Timetable API - Version 3 v3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/ptv.vic.gov.au/v3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/ptv.vic.gov.au/v3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
