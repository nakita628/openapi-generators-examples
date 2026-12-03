import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Asana 1.0, official OpenAPI spec:
  // https://github.com/Asana/openapi/blob/f17a201c105741d3c7e3c6f36289b21b152f2faf/defs/asana_oas.yaml
  input: 'https://raw.githubusercontent.com/Asana/openapi/master/defs/asana_oas.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
