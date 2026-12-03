import { Elysia, t } from 'elysia'
import { ScoreboardGameSchema } from '../../components/schemas'
import { ScoreboardModel } from './model'

export const scoreboard = new Elysia()
  .model({ ScoreboardGame: ScoreboardGameSchema })
  .get('/scoreboard', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScoreboardModel.getScoreboardQuery,
    response: { 200: ScoreboardModel.getScoreboardResponse200, 400: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'Live game results (Patreon only)',
      description: 'Get live game results',
      operationId: 'getScoreboard',
    },
  })
