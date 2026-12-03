import { defineConfig } from 'takibi-hono/config'

// Amazon CloudDirectory 2017-01-11, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/clouddirectory/2017-01-11/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/clouddirectory/2017-01-11/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
