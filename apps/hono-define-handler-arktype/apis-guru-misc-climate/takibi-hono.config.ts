import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Climate FieldView Platform APIs 4.0.11, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/climate.com/4.0.11/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/climate.com/4.0.11/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
