import { defineConfig } from 'takibi-hono/config'

// BizToc v1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/biztoc.com/v1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/biztoc.com/v1/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
