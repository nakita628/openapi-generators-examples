import { Elysia } from 'elysia'
import { BridgeDeleteJsonModel } from './model'

export const bridgeDeleteJson = new Elysia().post('/bridge.delete.json', () => { throw new Error('Not implemented') }, {
  response: { 200: BridgeDeleteJsonModel.BridgeDeleteResponse200 },
  detail: {
    tags: ['bridge'],
    description: 'Delete bridge from the store.',
    operationId: 'BridgeDelete',
    security: [{ api_key: [], store_key: [] }],
  },
})
