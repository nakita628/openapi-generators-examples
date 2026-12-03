import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Stripe API 2026-09-30.endive, official OpenAPI spec:
  // https://github.com/stripe/openapi/blob/5237fa08d785bc435df80fe40c2416e2848e49b7/openapi/spec3.json
  input: 'https://raw.githubusercontent.com/stripe/openapi/master/openapi/spec3.json',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
