import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // OpenMeter API 1.0.0, official OpenAPI spec:
  // https://github.com/openmeterio/openmeter/blob/b39e08871c5dbf3dd0a217171550bd4c6b23e332/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/openmeterio/openmeter/main/api/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
