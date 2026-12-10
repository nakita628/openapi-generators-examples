import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Hypervisor API 0.3.0, official OpenAPI spec:
  // https://github.com/cloud-hypervisor/cloud-hypervisor/blob/ea35cd031602b69364a605dfa7299560f8e8ff5d/vmm/src/api/openapi/cloud-hypervisor.yaml
  input: 'https://raw.githubusercontent.com/cloud-hypervisor/cloud-hypervisor/main/vmm/src/api/openapi/cloud-hypervisor.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
