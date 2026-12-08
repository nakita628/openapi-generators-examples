import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Forem API V1 1.0.0, official OpenAPI spec:
  // https://github.com/forem/forem/blob/93d6d964d1c7554f93bd4bc165687b8225a8b9fb/swagger/v1/api_v1.json
  input: 'https://raw.githubusercontent.com/forem/forem/main/swagger/v1/api_v1.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
