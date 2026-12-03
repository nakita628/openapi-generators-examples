import { Elysia } from 'elysia'
import { DailyStatsSchema, DailyStatsNestedJsonSchema, ErrorSchema } from '../../components/schemas'
import { StatsModel } from './model'

export const stats = new Elysia()
  .model({
    DailyStats: DailyStatsSchema,
    DailyStatsNestedJson: DailyStatsNestedJsonSchema,
    Error: ErrorSchema,
  })
  .get('/stats/car', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.getDailyStatsQuery,
    response: { 200: 'DailyStats', default: 'Error' },
    detail: {
      tags: ['Cars Market API'],
      summary: 'Price, Miles and Days on Market stats',
      description: 'National, state and city level stats for price, miles and dom',
      operationId: 'getDailyStats',
    },
  })
