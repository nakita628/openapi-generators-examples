import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Api2Pdf - PDF Generation, Powered by AWS Lambda 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/api2pdf.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/api2pdf.com/1.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
