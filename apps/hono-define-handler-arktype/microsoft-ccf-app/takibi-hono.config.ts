import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // CCF Sample Logging App 2.8.7, official OpenAPI spec:
  // https://github.com/microsoft/CCF/blob/7a814952150fb33789cac8e07e16b26777051321/doc/schemas/app_openapi.json
  input: 'https://raw.githubusercontent.com/microsoft/CCF/main/doc/schemas/app_openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
