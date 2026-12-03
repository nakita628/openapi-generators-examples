import { Elysia } from 'elysia'
import {
  GameSchema,
  PenaltySchema,
  PeriodSchema,
  ScoringPlaySchema,
  SeriesSchema,
} from '../../components/schemas'
import { GamesbydateModel } from './model'

export const gamesbydate = new Elysia()
  .model({
    Game: GameSchema,
    Penalty: PenaltySchema,
    Period: PeriodSchema,
    ScoringPlay: ScoringPlaySchema,
    Series: SeriesSchema,
  })
  .get('/:format/GamesByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesbydateModel.GamesByDateParams,
    response: { 200: GamesbydateModel.GamesByDateResponse200 },
    detail: { tags: [], summary: 'Games by Date', operationId: 'GamesByDate' },
  })
