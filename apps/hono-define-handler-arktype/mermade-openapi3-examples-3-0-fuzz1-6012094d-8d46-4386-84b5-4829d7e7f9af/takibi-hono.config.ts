import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // do fugiat ea, official OpenAPI spec:
  // https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/fuzz1/6012094d-8d46-4386-84b5-4829d7e7f9af.yaml
  input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/fuzz1/6012094d-8d46-4386-84b5-4829d7e7f9af.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
