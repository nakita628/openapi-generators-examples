import { defineConfig } from 'asphodelos'

export default defineConfig({
  // SFTPGo v2.7.0, official OpenAPI spec:
  // https://github.com/drakkan/sftpgo/blob/b1d9a566d2a1c68769fb8468ad5a041dc0244f39/openapi/openapi.yaml
  input: 'https://raw.githubusercontent.com/drakkan/sftpgo/main/openapi/openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
