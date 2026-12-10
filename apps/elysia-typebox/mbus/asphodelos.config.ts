import { defineConfig } from 'asphodelos'

export default defineConfig({
  // M-Bus HTTPD API 0.3.5, official OpenAPI spec:
  // https://github.com/packom/mbus-api/blob/cdcfc1c3c2eafb01e86428684fe0bea1285be58d/api/openapi.yaml
  input: 'https://raw.githubusercontent.com/packom/mbus-api/master/api/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
