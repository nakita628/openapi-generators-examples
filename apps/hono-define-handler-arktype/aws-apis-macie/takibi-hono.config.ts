import { defineConfig } from 'takibi-hono/config'

// Amazon Macie 2017-12-19, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/macie/2017-12-19/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/macie/2017-12-19/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
