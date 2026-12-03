import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Amazon CodeGuru Profiler 2019-07-18, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/amazonaws.com/codeguruprofiler/2019-07-18/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/amazonaws.com/codeguruprofiler/2019-07-18/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
