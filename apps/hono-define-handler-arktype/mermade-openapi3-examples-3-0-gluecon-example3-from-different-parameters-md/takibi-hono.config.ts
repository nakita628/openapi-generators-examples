import { defineConfig } from 'takibi-hono/config'

// A version and revision matrix parameter 1.0.0, official OpenAPI spec:
// https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/gluecon/example3_from_._Different_parameters.md.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/gluecon/example3_from_._Different_parameters.md.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
