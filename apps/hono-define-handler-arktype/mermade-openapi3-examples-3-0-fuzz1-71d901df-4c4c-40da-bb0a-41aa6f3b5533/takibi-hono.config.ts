import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // cillum anim magna occaecat ut, official OpenAPI spec:
  // https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/fuzz1/71d901df-4c4c-40da-bb0a-41aa6f3b5533.yaml
  input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/fuzz1/71d901df-4c4c-40da-bb0a-41aa6f3b5533.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
