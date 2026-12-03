import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // magna Duis ipsum occaecat amet Ut ex nisi, official OpenAPI spec:
  // https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/fuzz1/f8c97f2c-efa9-4a93-bd39-e7008df12b47.yaml
  input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/fuzz1/f8c97f2c-efa9-4a93-bd39-e7008df12b47.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
