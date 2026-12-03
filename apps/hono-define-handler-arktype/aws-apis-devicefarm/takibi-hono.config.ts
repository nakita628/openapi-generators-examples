import { defineConfig } from 'takibi-hono/config'

// AWS Device Farm 2015-06-23, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/devicefarm/2015-06-23/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/devicefarm/2015-06-23/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
