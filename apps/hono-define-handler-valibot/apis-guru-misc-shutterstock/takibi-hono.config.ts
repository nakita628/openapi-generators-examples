import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Shutterstock API Explorer 1.1.32, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/shutterstock.com/1.1.32/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/shutterstock.com/1.1.32/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
