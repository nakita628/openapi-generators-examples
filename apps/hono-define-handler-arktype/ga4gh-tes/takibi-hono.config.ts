import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Task Execution Service 1.1.0, official OpenAPI spec:
  // https://github.com/ga4gh/task-execution-schemas/blob/8c57e049b0bbd08aab44871cf008897ce755c736/openapi/task_execution_service.openapi.yaml
  input: 'https://raw.githubusercontent.com/ga4gh/task-execution-schemas/develop/openapi/task_execution_service.openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
