import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Tasks API v2beta3, official OpenAPI spec:
  // https://github.com/APIs-guru/openapi-directory/blob/f04b8d0bcd39c52e1cf3ad7a5fe744709832ae49/APIs/googleapis.com/cloudtasks/v2beta3/openapi.yaml
  input: 'https://raw.githubusercontent.com/APIs-guru/openapi-directory/main/APIs/googleapis.com/cloudtasks/v2beta3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
