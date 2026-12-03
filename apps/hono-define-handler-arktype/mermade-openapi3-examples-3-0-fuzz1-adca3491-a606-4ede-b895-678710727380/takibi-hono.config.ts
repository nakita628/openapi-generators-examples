import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // est in sint minim irure in pariatur, official OpenAPI spec:
  // https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/fuzz1/adca3491-a606-4ede-b895-678710727380.yaml
  input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/fuzz1/adca3491-a606-4ede-b895-678710727380.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
