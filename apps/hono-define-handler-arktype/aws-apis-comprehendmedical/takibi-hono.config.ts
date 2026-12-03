import { defineConfig } from 'takibi-hono/config'

// AWS Comprehend Medical 2018-10-30, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/comprehendmedical/2018-10-30/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/comprehendmedical/2018-10-30/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
