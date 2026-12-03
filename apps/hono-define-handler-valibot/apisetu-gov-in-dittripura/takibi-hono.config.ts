import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Directorate of Information Technology, Government of Tripura, Tripura 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/dittripura/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/dittripura/3.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
