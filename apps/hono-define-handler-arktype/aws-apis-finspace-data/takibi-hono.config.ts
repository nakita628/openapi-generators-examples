import { defineConfig } from 'takibi-hono/config'

// FinSpace Public API 2020-07-13, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/finspace-data/2020-07-13/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/finspace-data/2020-07-13/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
