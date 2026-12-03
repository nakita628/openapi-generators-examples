import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // trash nothing 1.3, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/trashnothing.com/1.3/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/trashnothing.com/1.3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
