import { defineConfig } from 'takibi-hono/config'

// ETSI GS MEC 010-2 - Part 2: Application lifecycle, rules and requirements management 2.1.1, official OpenAPI spec:
// https://api.apis.guru/v2/specs/etsi.local/MEC010-2_AppPkgMgmt/2.1.1/openapi.yaml
export default defineConfig({ input: 'https://api.apis.guru/v2/specs/etsi.local/MEC010-2_AppPkgMgmt/2.1.1/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
