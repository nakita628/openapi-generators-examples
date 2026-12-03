import { defineConfig } from 'takibi-hono/config'

// Netlify's API documentation 2.63.1, official OpenAPI spec:
// https://open-api.netlify.com/openapi.json
export default defineConfig({ input: 'https://open-api.netlify.com/openapi.json', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
