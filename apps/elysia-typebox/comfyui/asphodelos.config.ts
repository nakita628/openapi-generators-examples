import { defineConfig } from 'asphodelos'

export default defineConfig({
  // ComfyUI API 1.0.0, official OpenAPI spec:
  // https://github.com/Comfy-Org/ComfyUI/blob/89f6f3d5e3c60deb13d82573bd1aeb85908f12e7/openapi.yaml
  input: 'https://raw.githubusercontent.com/Comfy-Org/ComfyUI/master/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
