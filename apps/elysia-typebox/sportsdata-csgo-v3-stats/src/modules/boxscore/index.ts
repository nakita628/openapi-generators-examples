import { Elysia } from 'elysia'
import { BoxScoreSchema, GameSchema, LeaderboardSchema, MapSchema } from '../../components/schemas'
import { BoxscoreModel } from './model'

export const boxscore = new Elysia()
  .model({
    BoxScore: BoxScoreSchema,
    Game: GameSchema,
    Leaderboard: LeaderboardSchema,
    Map: MapSchema,
  })
  .get('/:format/BoxScore/:gameid', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoreModel.BoxScoreParams,
    response: { 200: BoxscoreModel.BoxScoreResponse200 },
    detail: {
      tags: [],
      summary: 'Box Score',
      description: 'Box Scores by Date',
      operationId: 'BoxScore',
    },
  })
