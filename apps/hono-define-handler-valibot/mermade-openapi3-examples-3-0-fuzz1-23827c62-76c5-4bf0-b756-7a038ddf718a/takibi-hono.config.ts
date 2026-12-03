import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // minim commodo sed cillum aliqua cillum qui ea minim Excepteur, official OpenAPI spec:
  // https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/fuzz1/23827c62-76c5-4bf0-b756-7a038ddf718a.yaml
  input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/fuzz1/23827c62-76c5-4bf0-b756-7a038ddf718a.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
