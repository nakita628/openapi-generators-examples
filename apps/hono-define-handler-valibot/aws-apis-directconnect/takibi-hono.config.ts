import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Direct Connect 2012-10-25, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/directconnect/2012-10-25/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/directconnect/2012-10-25/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
