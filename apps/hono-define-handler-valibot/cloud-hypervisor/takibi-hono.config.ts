import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Cloud Hypervisor API 0.3.0, official OpenAPI spec:
  // https://github.com/cloud-hypervisor/cloud-hypervisor/blob/e292f64beeb4ca1faf2d0ecb9fefa6728c0be5f7/vmm/src/api/openapi/cloud-hypervisor.yaml
  input: 'https://raw.githubusercontent.com/cloud-hypervisor/cloud-hypervisor/main/vmm/src/api/openapi/cloud-hypervisor.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
