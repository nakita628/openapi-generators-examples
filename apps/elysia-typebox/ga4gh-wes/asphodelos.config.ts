import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Workflow Execution Service 1.1.0, official OpenAPI spec:
  // https://github.com/ga4gh/workflow-execution-service-schemas/blob/c3fb9fb7294311c7c08ac9d3fb143ab07ec67250/openapi/workflow_execution_service.openapi.yaml
  input: 'https://raw.githubusercontent.com/ga4gh/workflow-execution-service-schemas/develop/openapi/workflow_execution_service.openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
