import { defineConfig } from 'takibi-hono/config'

// Application Migration Service 2020-02-26, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/mgn/2020-02-26/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/mgn/2020-02-26/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
