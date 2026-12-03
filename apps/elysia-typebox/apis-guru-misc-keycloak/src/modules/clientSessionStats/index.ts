import { Elysia } from 'elysia'
import { ClientSessionStatsModel } from './model'

export const clientSessionStats = new Elysia().get(
  '/:realm/client-session-stats',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: ClientSessionStatsModel.getByRealmClientSessionStatsParams,
    response: { '2XX': ClientSessionStatsModel.getByRealmClientSessionStatsResponse2XX },
    detail: {
      tags: ['Realms Admin'],
      summary: 'Get client session stats   Returns a JSON map.',
      operationId: 'getByRealmClientSessionStats',
    },
  },
)
