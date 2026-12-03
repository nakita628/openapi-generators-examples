import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // REST Admin API 3.0.0, official OpenAPI spec:
  // https://github.com/confluentinc/kafka-rest/blob/33220887a3543b5187401ebb41cdfa4e6bcbd4d3/api/v3/openapi.yaml
  input: 'https://raw.githubusercontent.com/confluentinc/kafka-rest/master/api/v3/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
