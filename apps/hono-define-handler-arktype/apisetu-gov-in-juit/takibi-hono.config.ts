import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Jaypee University Of Information Technology, Waknaghat (H. P.) 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/juit/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/juit/3.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
