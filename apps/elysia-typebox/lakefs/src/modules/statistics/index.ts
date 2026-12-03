import { Elysia, t } from 'elysia'
import { ErrorSchema, StatsEventSchema, StatsEventsListSchema } from '../../components/schemas'
import { StatisticsModel } from './model'

export const statistics = new Elysia()
  .model({
    Error: ErrorSchema,
    StatsEvent: StatsEventSchema,
    StatsEventsList: StatsEventsListSchema,
  })
  .post('/statistics', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StatsEventsList',
    response: { 204: t.Void(), 400: 'Error', 401: 'Error', 429: t.Void(), default: 'Error' },
    detail: {
      tags: ['internal'],
      summary: 'post stats events, this endpoint is meant for internal use only',
      operationId: 'postStatsEvents',
    },
  })
