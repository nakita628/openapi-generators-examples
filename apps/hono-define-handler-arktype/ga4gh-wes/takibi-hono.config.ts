import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Workflow Execution Service 1.1.0, official OpenAPI spec:
  // https://github.com/ga4gh/workflow-execution-service-schemas/blob/c3fb9fb7294311c7c08ac9d3fb143ab07ec67250/openapi/workflow_execution_service.openapi.yaml
  input: 'https://raw.githubusercontent.com/ga4gh/workflow-execution-service-schemas/develop/openapi/workflow_execution_service.openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
