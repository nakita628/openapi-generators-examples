import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Podman Desktop AI Lab API 0.0.1, official OpenAPI spec:
  // https://github.com/containers/podman-desktop-extension-ai-lab/blob/a2ae24752276adba33568961efe0069747cf1705/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/containers/podman-desktop-extension-ai-lab/main/api/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
