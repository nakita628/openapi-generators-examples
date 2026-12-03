import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Email Activity (beta) 1.0.0, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/sendgrid.com/1.0.0/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/sendgrid.com/1.0.0/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
