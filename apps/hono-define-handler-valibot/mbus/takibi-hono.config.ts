import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // M-Bus HTTPD API 0.3.5, official OpenAPI spec:
  // https://github.com/packom/mbus-api/blob/cdcfc1c3c2eafb01e86428684fe0bea1285be58d/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/packom/mbus-api/master/api/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
