import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Lex Model Building Service 2017-04-19, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/lex-models/2017-04-19/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
