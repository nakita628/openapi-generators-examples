import { defineConfig } from 'takibi-hono/config'

// Amazon Macie 2 2020-01-01, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/macie2/2020-01-01/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/macie2/2020-01-01/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
