import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Joint Entrance Examination Council, Uttar Pradesh, Uttar Pradesh 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/jeecup/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/jeecup/3.0.0/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
