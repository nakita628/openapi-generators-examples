import { defineConfig } from 'takibi-hono/config'

// Amazon Inspector 2016-02-16, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/inspector/2016-02-16/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/inspector/2016-02-16/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
