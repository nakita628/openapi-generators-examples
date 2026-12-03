import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Tamil Nadu State Board (Tamil Nadu Directorate of Government Examinations), Tamil Nadu 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/dgecerttn/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/dgecerttn/3.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
