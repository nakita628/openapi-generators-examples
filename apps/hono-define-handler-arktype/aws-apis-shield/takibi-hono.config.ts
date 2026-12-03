import { defineConfig } from 'takibi-hono/config'

// AWS Shield 2016-06-02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/shield/2016-06-02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/shield/2016-06-02/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
