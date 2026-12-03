import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Cloud Hypervisor API 0.3.0, official OpenAPI spec:
  // https://github.com/cloud-hypervisor/cloud-hypervisor/blob/dd5cb27fe61c1ba7d1c7103770b71783856d765c/vmm/src/api/openapi/cloud-hypervisor.yaml
  input: 'https://raw.githubusercontent.com/cloud-hypervisor/cloud-hypervisor/main/vmm/src/api/openapi/cloud-hypervisor.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
