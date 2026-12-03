import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // A parameter with an array of ints 1.0.0, official OpenAPI spec:
  // https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/gluecon/example2_from_._Different_parameters.md.yaml
  input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/gluecon/example2_from_._Different_parameters.md.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
