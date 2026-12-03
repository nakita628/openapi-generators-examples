import { defineConfig } from 'takibi-hono/config'

// Amazon EMR 2009-03-31, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/elasticmapreduce/2009-03-31/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/elasticmapreduce/2009-03-31/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
