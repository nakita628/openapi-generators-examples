import { defineConfig } from 'takibi-hono/config'

// Amazon Elastic Block Store 2019-11-02, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ebs/2019-11-02/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ebs/2019-11-02/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
