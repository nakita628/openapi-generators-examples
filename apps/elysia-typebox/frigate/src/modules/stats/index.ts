import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { StatsModel } from './model'

export const stats = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: StatsModel.stats_stats_getResponse200 },
    detail: {
      tags: ['App'],
      summary: 'Stats',
      description: '**Access:** Any authenticated user.',
      operationId: 'stats_stats_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/stats/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatsModel.stats_history_stats_history_getQuery,
    response: {
      200: StatsModel.stats_history_stats_history_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Stats History',
      description: '**Access:** Admin role required.',
      operationId: 'stats_history_stats_history_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
