import { defineConfig } from 'takibi-hono/config'

// Schemas 2019-12-02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/schemas/2019-12-02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/schemas/2019-12-02/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
