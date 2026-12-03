import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Goa State Board of Secondary and Higher Secondary Education, Goa 3.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/apisetu.gov.in/gbshse/3.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/apisetu.gov.in/gbshse/3.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
