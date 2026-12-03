import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // AWS Application Cost Profiler 2020-09-10, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/applicationcostprofiler/2020-09-10/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/applicationcostprofiler/2020-09-10/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
