import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Mollie API 1.0.0, official OpenAPI spec:
  // https://github.com/mollie/openapi/blob/39fb7b30034d004cd4ac800e5326db6ef01a93ce/specs.yaml
  input: 'https://raw.githubusercontent.com/mollie/openapi/main/specs.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
