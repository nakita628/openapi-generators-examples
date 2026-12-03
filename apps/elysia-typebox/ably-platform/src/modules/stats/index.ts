import { Elysia } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { StatsModel } from './model'

export const stats = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/stats', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: StatsModel.getStatsQuery,
    headers: StatsModel.getStatsHeaders,
    response: { '2XX': StatsModel.getStatsResponse2XX, default: 'Error' },
    detail: {
      tags: ['Stats'],
      summary: 'Retrieve usage statistics for an application',
      description:
        'The Ably system can be queried to obtain usage statistics for a given application, and results are provided aggregated across all channels in use in the application in the specified period. Stats may be used to track usage against account quotas.',
      operationId: 'getStats',
    },
  })
