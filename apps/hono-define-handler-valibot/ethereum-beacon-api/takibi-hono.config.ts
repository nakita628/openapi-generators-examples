import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Eth Beacon Node API Dev - Ethereum Proof-of-Stake Consensus Specification v1.7.0-beta.3, official OpenAPI spec:
  // https://github.com/ethereum/beacon-APIs/blob/3551ad77e9fc4b3840039631ef13d5905e9eb9a3/beacon-node-oapi.yaml
  input: 'https://raw.githubusercontent.com/ethereum/beacon-APIs/master/beacon-node-oapi.yaml',
  schema: 'valibot', defineHandler: { output: 'src/routes.ts', template: true },
})
