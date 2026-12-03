import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // HTTP Bridge API Reference 0.1.0, official OpenAPI spec:
  // https://github.com/strimzi/strimzi-kafka-bridge/blob/cec372d25aa8ef80c11890763c6a6846864f8af5/src/main/resources/openapi.json
  input: 'https://raw.githubusercontent.com/strimzi/strimzi-kafka-bridge/main/src/main/resources/openapi.json',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
