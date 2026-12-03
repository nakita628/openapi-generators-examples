import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // magna Duis ipsum occaecat amet Ut ex nisi, official OpenAPI spec:
  // https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/fuzz1/50aea792-0425-474d-938b-fc8a7387739a.yaml
  input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/fuzz1/50aea792-0425-474d-938b-fc8a7387739a.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
