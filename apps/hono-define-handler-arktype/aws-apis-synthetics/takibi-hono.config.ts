import { defineConfig } from 'takibi-hono/config'

// Synthetics 2017-10-11, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/synthetics/2017-10-11/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/synthetics/2017-10-11/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
