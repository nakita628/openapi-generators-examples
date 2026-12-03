import { defineConfig } from 'asphodelos'

export default defineConfig({
  // Pinecone Control Plane API 2025-04, official OpenAPI spec:
  // https://github.com/pinecone-io/pinecone-api/blob/7855e85a905eacf2f1069a0f1b5e578c69d85d26/2025-04/db_control_2025-04.oas.yaml
  input: 'https://raw.githubusercontent.com/pinecone-io/pinecone-api/main/2025-04/db_control_2025-04.oas.yaml',
  client: { output: 'src/lib/client.ts', baseUrl: { env: 'VITE_API_URL' } },
  swr: { output: 'src/hooks/swr.ts' },
  'tanstack-query': { output: 'src/hooks/tanstack-query.ts' },
  'preact-query': { output: 'src/hooks/preact-query.ts' },
  'solid-query': { output: 'src/hooks/solid-query.ts' },
  'vue-query': { output: 'src/hooks/vue-query.ts' },
  'svelte-query': { output: 'src/hooks/svelte-query.ts' },
  'angular-query': { output: 'src/hooks/angular-query.ts' },
})
