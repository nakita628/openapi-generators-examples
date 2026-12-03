import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Clerk Backend API 2025-04-10, official OpenAPI spec:
  // https://github.com/clerk/openapi-specs/blob/9c342c94266d22ec37cffb3dd5f099326e30f1a4/bapi/2025-04-10.yml
  input: 'https://raw.githubusercontent.com/clerk/openapi-specs/main/bapi/2025-04-10.yml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
