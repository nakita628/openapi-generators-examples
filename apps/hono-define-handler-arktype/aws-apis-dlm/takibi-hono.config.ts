import { defineConfig } from 'takibi-hono/config'

// Amazon Data Lifecycle Manager 2018-01-12, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/dlm/2018-01-12/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/dlm/2018-01-12/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
