import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // MISP Automation API 2.5, official OpenAPI spec:
  // https://github.com/MISP/MISP/blob/d66fb5ce29e7f8209db70380555d80ef93141801/app/webroot/doc/openapi.yaml
  input: 'https://raw.githubusercontent.com/MISP/MISP/2.5/app/webroot/doc/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
