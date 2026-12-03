import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Ceph REST API v1, official OpenAPI spec:
  // https://github.com/ceph/ceph/blob/e7743d24ec49243c5e05431059752ca063adbcfb/src/pybind/mgr/dashboard/openapi.yaml
  input: 'https://raw.githubusercontent.com/ceph/ceph/main/src/pybind/mgr/dashboard/openapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
