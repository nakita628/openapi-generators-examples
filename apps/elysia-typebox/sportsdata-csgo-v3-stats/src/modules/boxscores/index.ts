import { Elysia } from 'elysia'
import { BoxScoreSchema, GameSchema, LeaderboardSchema, MapSchema } from '../../components/schemas'
import { BoxscoresModel } from './model'

export const boxscores = new Elysia()
  .model({
    BoxScore: BoxScoreSchema,
    Game: GameSchema,
    Leaderboard: LeaderboardSchema,
    Map: MapSchema,
  })
  .get('/:format/BoxScores/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoresModel.BoxScoresByDateParams,
    response: { 200: BoxscoresModel.BoxScoresByDateResponse200 },
    detail: {
      tags: [],
      summary: 'Box Scores by Date',
      description: 'Box Scores by Date',
      operationId: 'BoxScoresByDate',
    },
  })
