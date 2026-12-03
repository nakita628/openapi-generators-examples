import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Congress.gov API 3, official OpenAPI spec:
  // https://github.com/LibraryOfCongress/api.congress.gov/blob/bf9417c07d1a49cc211cba71756f4bd367561642/Documentation/openapi.yaml
  input: 'https://raw.githubusercontent.com/LibraryOfCongress/api.congress.gov/main/Documentation/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
