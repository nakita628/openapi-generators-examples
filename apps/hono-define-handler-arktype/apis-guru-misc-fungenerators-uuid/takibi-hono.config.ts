import { defineConfig } from 'takibi-hono/config'

// UUID Generation API 1.5, official OpenAPI spec:
// https://api.apis.guru/v2/specs/fungenerators.com/uuid/1.5/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/fungenerators.com/uuid/1.5/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
