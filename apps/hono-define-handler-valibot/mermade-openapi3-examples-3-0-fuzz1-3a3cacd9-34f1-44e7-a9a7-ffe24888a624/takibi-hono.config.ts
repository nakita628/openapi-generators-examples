import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // cillum anim magna occaecat ut, official OpenAPI spec:
  // https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/fuzz1/3a3cacd9-34f1-44e7-a9a7-ffe24888a624.yaml
  input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/fuzz1/3a3cacd9-34f1-44e7-a9a7-ffe24888a624.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
