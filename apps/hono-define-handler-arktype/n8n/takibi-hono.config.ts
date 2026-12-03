import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // n8n Public API 1.1.1, official OpenAPI spec:
  // https://github.com/n8n-io/n8n/blob/c370dac731d3b36fab68d930115aafe66eab81d4/packages/cli/src/public-api/v1/openapi.yml
  input: 'https://raw.githubusercontent.com/n8n-io/n8n/master/packages/cli/src/public-api/v1/openapi.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
