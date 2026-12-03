import { defineConfig } from 'takibi-hono/config'

// Amazon CodeGuru Profiler 2019-07-18, official OpenAPI spec:
// https://api.apis.guru/v2/specs/amazonaws.com/codeguruprofiler/2019-07-18/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/amazonaws.com/codeguruprofiler/2019-07-18/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
