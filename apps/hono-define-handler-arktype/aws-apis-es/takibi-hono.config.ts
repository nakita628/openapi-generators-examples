import { defineConfig } from 'takibi-hono/config'

// Amazon Elasticsearch Service 2015-01-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/es/2015-01-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/es/2015-01-01/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
