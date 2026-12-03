import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cal.diy API v2 1.0.0, official OpenAPI spec:
  // https://github.com/calcom/cal.com/blob/ae027bb70e694e2d2c44569f398d6cbcee0389b1/docs/api-reference/v2/openapi.json
  input: 'https://raw.githubusercontent.com/calcom/cal.com/main/docs/api-reference/v2/openapi.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
