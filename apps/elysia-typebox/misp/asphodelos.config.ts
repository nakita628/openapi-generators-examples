import { defineConfig } from 'asphodelos'

export default defineConfig({
  // MISP Automation API 2.5, official OpenAPI spec:
  // https://github.com/MISP/MISP/blob/d66fb5ce29e7f8209db70380555d80ef93141801/app/webroot/doc/openapi.yaml
  input: 'https://raw.githubusercontent.com/MISP/MISP/2.5/app/webroot/doc/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
