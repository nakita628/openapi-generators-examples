import { Elysia, t } from 'elysia'
import { TunnelauthModel } from './model'

export const tunnelauth = new Elysia()
  .get('/tunnelauth', ({ query }) => { throw new Error('Not implemented') }, {
    query: TunnelauthModel.getTunnelauthQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Authentication'], operationId: 'getTunnelauth' },
  })
  .post('/tunnelauth', ({ query }) => { throw new Error('Not implemented') }, {
    query: TunnelauthModel.postTunnelauthQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Authentication'], operationId: 'postTunnelauth' },
  })
