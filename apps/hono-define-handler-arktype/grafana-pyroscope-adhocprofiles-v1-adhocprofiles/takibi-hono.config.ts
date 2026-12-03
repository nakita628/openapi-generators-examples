import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // adhocprofiles.v1 v1.0.0, official OpenAPI spec:
  // https://github.com/grafana/pyroscope/blob/1ce8b018085fa1d5d4294ff518618abc3f7cf4c3/api/connect-openapi/gen/adhocprofiles/v1/adhocprofiles.openapi.yaml
  input: 'https://raw.githubusercontent.com/grafana/pyroscope/main/api/connect-openapi/gen/adhocprofiles/v1/adhocprofiles.openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
