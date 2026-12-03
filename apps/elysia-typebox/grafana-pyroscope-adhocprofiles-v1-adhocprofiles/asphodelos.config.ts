import { defineConfig } from 'asphodelos'

export default defineConfig({
  // adhocprofiles.v1 v1.0.0, official OpenAPI spec:
  // https://github.com/grafana/pyroscope/blob/1ce8b018085fa1d5d4294ff518618abc3f7cf4c3/api/connect-openapi/gen/adhocprofiles/v1/adhocprofiles.openapi.yaml
  input: 'https://raw.githubusercontent.com/grafana/pyroscope/main/api/connect-openapi/gen/adhocprofiles/v1/adhocprofiles.openapi.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
