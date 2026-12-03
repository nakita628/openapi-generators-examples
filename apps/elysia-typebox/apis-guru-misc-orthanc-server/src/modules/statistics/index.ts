import { Elysia } from 'elysia'
import { StatisticsModel } from './model'

export const statistics = new Elysia().get('/statistics', () => { throw new Error('Not implemented') }, {
  response: { 200: StatisticsModel.getStatisticsResponse200 },
  detail: {
    tags: ['System'],
    summary: 'Get database statistics',
    description: 'Get statistics related to the database of Orthanc',
    operationId: 'getStatistics',
  },
})
