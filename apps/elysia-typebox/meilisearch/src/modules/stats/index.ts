import { Elysia } from 'elysia'
import {
  CodeSchema,
  ErrorTypeSchema,
  IndexStatsSchema,
  ResponseErrorSchema,
  StatsSchema,
} from '../../components/schemas'
import { StatsModel } from './model'

export const stats = new Elysia()
  .model({
    Code: CodeSchema,
    ErrorType: ErrorTypeSchema,
    IndexStats: IndexStatsSchema,
    ResponseError: ResponseErrorSchema,
    Stats: StatsSchema,
  })
  .get('/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Stats', 401: 'ResponseError' },
    detail: {
      tags: ['Stats'],
      summary: 'Get stats of all indexes.',
      description: 'Get stats of all indexes.',
      operationId: 'get_stats',
      security: [{ Bearer: ['stats.get', 'stats.*', '*'] }],
    },
  })
