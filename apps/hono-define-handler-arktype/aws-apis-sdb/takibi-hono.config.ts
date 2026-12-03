import { defineConfig } from 'takibi-hono/config'

// Amazon SimpleDB 2009-04-15, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/sdb/2009-04-15/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/sdb/2009-04-15/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
