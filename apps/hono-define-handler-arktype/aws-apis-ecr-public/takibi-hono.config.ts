import { defineConfig } from 'takibi-hono/config'

// Amazon Elastic Container Registry Public 2020-10-30, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/ecr-public/2020-10-30/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/ecr-public/2020-10-30/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
