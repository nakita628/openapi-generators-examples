import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Meraki Dashboard API 1.76.0, official OpenAPI spec:
  // https://github.com/meraki/openapi/blob/666b3fa9231c31930d6eda59598267024ea92fac/openapi/spec3.json
  input: 'https://raw.githubusercontent.com/meraki/openapi/master/openapi/spec3.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
