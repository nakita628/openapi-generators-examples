import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon Lex Model Building V2 2020-08-07, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/models.lex.v2/2020-08-07/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/models.lex.v2/2020-08-07/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
