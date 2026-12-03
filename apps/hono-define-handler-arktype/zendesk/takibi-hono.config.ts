import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Support API 2.0.0, official OpenAPI spec:
  // https://developer.zendesk.com/zendesk/oas.yaml
  input: 'https://developer.zendesk.com/zendesk/oas.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
