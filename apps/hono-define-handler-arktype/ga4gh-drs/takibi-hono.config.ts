import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Data Repository Service 1.5.0, official OpenAPI spec:
  // https://github.com/ga4gh/data-repository-service-schemas/blob/3a0f149a5ed835b718d2a80d96fd1f04e5d22014/openapi/data_repository_service.openapi.yaml
  input: 'https://raw.githubusercontent.com/ga4gh/data-repository-service-schemas/develop/openapi/data_repository_service.openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
