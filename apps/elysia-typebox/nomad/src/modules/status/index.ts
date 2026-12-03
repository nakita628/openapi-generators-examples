import { Elysia, t } from 'elysia'
import { StatusModel } from './model'

export const status = new Elysia()
  .get('/status/leader', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: StatusModel.GetStatusLeaderQuery,
    headers: StatusModel.GetStatusLeaderHeaders,
    response: {
      200: StatusModel.GetStatusLeaderResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Status'],
      operationId: 'GetStatusLeader',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .get('/status/peers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: StatusModel.GetStatusPeersQuery,
    headers: StatusModel.GetStatusPeersHeaders,
    response: {
      200: StatusModel.GetStatusPeersResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Status'],
      operationId: 'GetStatusPeers',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
