import { Elysia, t } from 'elysia'
import { RankingWeekSchema } from '../../components/schemas'
import { RankingsModel } from './model'

export const rankings = new Elysia()
  .model({ RankingWeek: RankingWeekSchema })
  .get('/rankings', ({ query }) => { throw new Error('Not implemented') }, {
    query: RankingsModel.getRankingsQuery,
    response: { 200: RankingsModel.getRankingsResponse200, 400: t.Void() },
    detail: {
      tags: ['rankings'],
      summary: 'Historical polls and rankings',
      description: 'Poll rankings',
      operationId: 'getRankings',
    },
  })
