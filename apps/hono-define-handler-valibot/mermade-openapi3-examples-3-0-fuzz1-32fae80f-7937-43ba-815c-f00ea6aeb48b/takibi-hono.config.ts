import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // in amet culpa reprehenderit non sunt et ipsum, official OpenAPI spec:
  // https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/fuzz1/32fae80f-7937-43ba-815c-f00ea6aeb48b.yaml
  input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/fuzz1/32fae80f-7937-43ba-815c-f00ea6aeb48b.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
