import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // fluss-gateway 1.1.0-SNAPSHOT, official OpenAPI spec:
  // https://github.com/apache/fluss/blob/9ae83ae574dd796f2a48ed5a0b30506bc6beddf5/fluss-gateway/openapi.yaml
  input: 'https://raw.githubusercontent.com/apache/fluss/main/fluss-gateway/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
