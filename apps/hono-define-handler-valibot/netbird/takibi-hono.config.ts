import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // NetBird REST API 0.0.1, official OpenAPI spec:
  // https://github.com/netbirdio/netbird/blob/6219d955fd11fdb065929cc61252f5f6f0b84ff0/shared/management/http/api/openapi.yml
  input: 'https://raw.githubusercontent.com/netbirdio/netbird/main/shared/management/http/api/openapi.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
