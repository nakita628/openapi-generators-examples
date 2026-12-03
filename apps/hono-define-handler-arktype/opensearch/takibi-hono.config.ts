import { defineConfig } from 'takibi-hono/config'

// OpenSearch API Specification 0.3.0, official OpenAPI spec:
// https://github.com/opensearch-project/opensearch-api-specification/releases/download/main-latest/opensearch-openapi.yaml
export default defineConfig({ input: 'https://github.com/opensearch-project/opensearch-api-specification/releases/download/main-latest/opensearch-openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
