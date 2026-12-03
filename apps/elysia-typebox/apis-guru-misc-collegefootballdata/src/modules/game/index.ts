import { Elysia } from 'elysia'
import { BoxScoreSchema } from '../../components/schemas'
import { GameModel } from './model'

export const game = new Elysia()
  .model({ BoxScore: BoxScoreSchema })
  .get('/game/box/advanced', ({ query }) => { throw new Error('Not implemented') }, {
    query: GameModel.getAdvancedBoxScoreQuery,
    response: { 200: 'BoxScore' },
    detail: {
      tags: ['games'],
      summary: 'Advanced box scores',
      description: 'Get advanced box score data',
      operationId: 'getAdvancedBoxScore',
    },
  })
