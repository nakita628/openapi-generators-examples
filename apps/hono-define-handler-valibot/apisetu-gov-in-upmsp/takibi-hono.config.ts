import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // UP State Board of High School and Intermediate Education, Uttar Pradesh 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/upmsp/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/upmsp/3.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
