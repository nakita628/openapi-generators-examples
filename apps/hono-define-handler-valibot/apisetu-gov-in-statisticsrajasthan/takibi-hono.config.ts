import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Directorate of Economics and Statistics Cum Chief Registrar, Rajasthan, Rajasthan 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/statisticsrajasthan/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/statisticsrajasthan/3.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
