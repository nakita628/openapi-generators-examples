import { Elysia } from 'elysia'
import { APIStatsResponseSchema } from '../../components/schemas'
import { StatsJsonModel } from './model'

export const statsJson = new Elysia()
  .model({ APIStatsResponse: APIStatsResponseSchema })
  .get('/stats.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'APIStatsResponse' },
    detail: {
      tags: ['operations'],
      summary: 'Get stats about API endpoints.',
      description: 'Retrieve the stats about API endpoints.',
      operationId: 'retrieveAPIStats',
    },
  })
