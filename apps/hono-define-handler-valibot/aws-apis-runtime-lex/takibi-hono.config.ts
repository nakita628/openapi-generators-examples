import { defineConfig } from 'takibi-hono/config'

// Amazon Lex Runtime Service 2016-11-28, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/runtime.lex/2016-11-28/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/runtime.lex/2016-11-28/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
