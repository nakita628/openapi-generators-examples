import { defineConfig } from 'takibi-hono/config'

// Thing API (@alasdairhurst on GitHub) 0.0.0, official OpenAPI spec:
// https://github.com/Mermade/openapi3-examples/blob/9c2997e1a25919a8182080cc43a4db06d2dc775d/3.0/pass/extensionsEverywhere.yaml
export default defineConfig({ input: 'https://raw.githubusercontent.com/Mermade/openapi3-examples/master/3.0/pass/extensionsEverywhere.yaml', schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true } })
