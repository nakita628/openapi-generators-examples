import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // The Mercure protocol 1.0.0, official OpenAPI spec:
  // https://github.com/dunglas/mercure/blob/80fd031c56f123077975ed4e1bad74d675c2f1aa/spec/openapi.yaml
  input: 'https://raw.githubusercontent.com/dunglas/mercure/main/spec/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
