import { defineConfig } from 'takibi-hono/config'

// Braket 2019-09-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/braket/2019-09-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/braket/2019-09-01/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
