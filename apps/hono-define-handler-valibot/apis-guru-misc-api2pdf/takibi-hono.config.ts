import { defineConfig } from 'takibi-hono/config'

// Api2Pdf - PDF Generation, Powered by AWS Lambda 1.0.0, official OpenAPI spec:
// https://api.apis.guru/v2/specs/api2pdf.com/1.0.0/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/api2pdf.com/1.0.0/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
