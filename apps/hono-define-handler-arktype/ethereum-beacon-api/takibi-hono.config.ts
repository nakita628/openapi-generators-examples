import { defineConfig } from 'takibi-hono/config'

export default defineConfig({
  // Eth Beacon Node API Dev - Ethereum Proof-of-Stake Consensus Specification v1.7.0-beta.3, official OpenAPI spec:
  // https://github.com/ethereum/beacon-APIs/blob/cd011c6125a6c06573a49da95e0737e54b96d0e1/beacon-node-oapi.yaml
  input: 'https://raw.githubusercontent.com/ethereum/beacon-APIs/master/beacon-node-oapi.yaml',
  schema: 'arktype', defineHandler: { output: 'src/routes.ts', template: true },
})
