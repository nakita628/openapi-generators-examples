import { Elysia } from 'elysia'
import { StatisticsSchema } from '../../components/schemas'
import { StatisticsModel } from './model'

export const statistics = new Elysia()
  .model({ Statistics: StatisticsSchema })
  .get('/statistics', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatisticsModel.getStatisticsQuery,
    response: { 200: StatisticsModel.getStatisticsResponse200 },
    detail: {
      tags: ['Statistics'],
      summary: 'Fetch server Statistics',
      operationId: 'getStatistics',
    },
  })
