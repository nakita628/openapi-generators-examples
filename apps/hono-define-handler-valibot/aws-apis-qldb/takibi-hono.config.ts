import { defineConfig } from 'takibi-hono/config'

// Amazon QLDB 2019-01-02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/qldb/2019-01-02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/qldb/2019-01-02/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
