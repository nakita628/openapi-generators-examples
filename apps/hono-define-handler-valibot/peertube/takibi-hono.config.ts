import { defineConfig } from 'takibi-hono/config'

// PeerTube 8.3.0, official OpenAPI spec:
// https://github.com/Chocobozzz/PeerTube/blob/117db93cf92da48532c7df371b95d4b28e1a6520/support/doc/api/openapi.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/Chocobozzz/PeerTube/develop/support/doc/api/openapi.yaml', schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true } })
