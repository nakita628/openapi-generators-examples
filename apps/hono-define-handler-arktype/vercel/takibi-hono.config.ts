import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Vercel API 0.0.1, official OpenAPI spec:
  // https://openapi.vercel.sh/
  input: 'https://openapi.vercel.sh/',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
