import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Hypervisor API 0.3.0, official OpenAPI spec:
  // https://github.com/cloud-hypervisor/cloud-hypervisor/blob/dd5cb27fe61c1ba7d1c7103770b71783856d765c/vmm/src/api/openapi/cloud-hypervisor.yaml
  input: 'https://raw.githubusercontent.com/cloud-hypervisor/cloud-hypervisor/main/vmm/src/api/openapi/cloud-hypervisor.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
