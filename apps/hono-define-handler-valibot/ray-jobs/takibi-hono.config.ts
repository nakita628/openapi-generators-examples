import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Ray Jobs API 4.0.0, official OpenAPI spec:
  // https://github.com/ray-project/ray/blob/6a8a764ffccb0a4389c76824d9fe43263d7c1707/doc/source/cluster/running-applications/job-submission/openapi.yml
  input: 'https://raw.githubusercontent.com/ray-project/ray/master/doc/source/cluster/running-applications/job-submission/openapi.yml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
