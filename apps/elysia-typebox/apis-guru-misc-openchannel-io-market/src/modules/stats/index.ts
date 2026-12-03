import { Elysia, t } from 'elysia'
import { StatsModel } from './model'

export const stats = new Elysia()
  .post('/stats/increment/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatsModel.postStatsIncrementByFieldParams,
    query: StatsModel.postStatsIncrementByFieldQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['stats: Find marketplace statistics'],
      summary: 'Increments a statistics field',
      description: 'increment a statistics field',
      operationId: 'postStatsIncrementByField',
    },
  })
  .get('/stats/series/:period/:fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StatsModel.getStatsSeriesByPeriodByFieldsParams,
    query: StatsModel.getStatsSeriesByPeriodByFieldsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['stats: Find marketplace statistics'],
      summary: 'Return a timeseries for a particular field',
      description:
        'Return a timeseries nested array containing date and value. Example: [[1406520000000,2],[1406606400000,34],[1406692800000,245],...]',
      operationId: 'getStatsSeriesByPeriodByFields',
    },
  })
  .get('/stats/total', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.getStatsTotalQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['stats: Find marketplace statistics'],
      summary: 'Returns the total number of events for a particular field.',
      operationId: 'getStatsTotal',
    },
  })
