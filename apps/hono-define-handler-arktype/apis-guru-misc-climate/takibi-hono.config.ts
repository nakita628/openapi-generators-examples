import { defineConfig } from 'takibi-hono/config'

// Climate FieldView Platform APIs 4.0.11, official OpenAPI spec:
// https://api.apis.guru/v2/specs/climate.com/4.0.11/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/climate.com/4.0.11/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
