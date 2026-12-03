import { defineConfig } from 'asphodelos'

export default defineConfig({
  // App Components 0.1, official OpenAPI spec:
  // https://github.com/Asana/openapi/blob/f17a201c105741d3c7e3c6f36289b21b152f2faf/defs/app_components_oas.yaml
  input: 'https://raw.githubusercontent.com/Asana/openapi/master/defs/app_components_oas.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
