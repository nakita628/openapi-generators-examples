import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Hypervisor API 0.3.0, official OpenAPI spec:
  // https://github.com/cloud-hypervisor/cloud-hypervisor/blob/4d468c85920c4964afb888cf1d50ae0b20250431/vmm/src/api/openapi/cloud-hypervisor.yaml
  input: 'https://raw.githubusercontent.com/cloud-hypervisor/cloud-hypervisor/main/vmm/src/api/openapi/cloud-hypervisor.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
