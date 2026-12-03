import { defineConfig } from 'takibi-hono/config'

// Amazon Lex Model Building Service 2017-04-19, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
