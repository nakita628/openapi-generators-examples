import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Knock Management API (mAPI) 1.0, official OpenAPI spec:
  // https://github.com/knocklabs/docs/blob/9fe5a87aa6a801a1a6604596891b4a5bce5738a0/data/specs/mapi/openapi.yml
  input: 'https://raw.githubusercontent.com/knocklabs/docs/main/data/specs/mapi/openapi.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
