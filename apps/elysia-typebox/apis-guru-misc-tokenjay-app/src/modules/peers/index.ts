import { Elysia, t } from 'elysia'
import { PeersModel } from './model'

export const peers = new Elysia().get('/peers/list', ({ query }) => { throw new Error('Not implemented') }, {
  query: PeersModel.getPeersListQuery,
  response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void(), 409: t.Void() },
  detail: {
    tags: ['peerDetection'],
    summary: 'Lists known peers sorted by block height',
    operationId: 'getPeersList',
  },
})
