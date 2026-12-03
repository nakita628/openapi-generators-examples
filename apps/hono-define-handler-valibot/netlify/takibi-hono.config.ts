import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Netlify's API documentation 2.63.1, official OpenAPI spec:
  // https://open-api.netlify.com/openapi.json
  input: 'https://open-api.netlify.com/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
