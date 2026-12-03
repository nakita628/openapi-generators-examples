import { Elysia } from 'elysia'
import { BridgeUpdateJsonModel } from './model'

export const bridgeUpdateJson = new Elysia().post('/bridge.update.json', () => { throw new Error('Not implemented') }, {
  response: { 200: BridgeUpdateJsonModel.BridgeUpdateResponse200 },
  detail: {
    tags: ['bridge'],
    description: 'Update bridge in the store.',
    operationId: 'BridgeUpdate',
    security: [{ api_key: [], store_key: [] }],
  },
})
