import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // ETSI GS MEC 010-2 - Part 2: Application lifecycle, rules and requirements management 2.1.1, official OpenAPI spec:
  // https://api.apis.guru/v2/specs/etsi.local/MEC010-2_AppPkgMgmt/2.1.1/openapi.yaml
  input: 'https://api.apis.guru/v2/specs/etsi.local/MEC010-2_AppPkgMgmt/2.1.1/openapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
