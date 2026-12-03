import { Elysia } from 'elysia'
import {
  BoxScoreSchema,
  GameSchema,
  PlayerGameSchema,
  QuarterSchema,
  SeriesSchema,
  TeamGameSchema,
} from '../../components/schemas'
import { BoxscoresdeltaModel } from './model'

export const boxscoresdelta = new Elysia()
  .model({
    BoxScore: BoxScoreSchema,
    Game: GameSchema,
    PlayerGame: PlayerGameSchema,
    Quarter: QuarterSchema,
    Series: SeriesSchema,
    TeamGame: TeamGameSchema,
  })
  .get('/:format/BoxScoresDelta/:date/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoresdeltaModel.BoxScoresByDateDeltaParams,
    response: { 200: BoxscoresdeltaModel.BoxScoresByDateDeltaResponse200 },
    detail: { tags: [], summary: 'Box Scores by Date Delta', operationId: 'BoxScoresByDateDelta' },
  })
