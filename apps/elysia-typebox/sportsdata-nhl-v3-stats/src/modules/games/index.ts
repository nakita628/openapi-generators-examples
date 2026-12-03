import { Elysia } from 'elysia'
import {
  GameSchema,
  PenaltySchema,
  PeriodSchema,
  ScoringPlaySchema,
  SeriesSchema,
} from '../../components/schemas'
import { GamesModel } from './model'

export const games = new Elysia()
  .model({
    Game: GameSchema,
    Penalty: PenaltySchema,
    Period: PeriodSchema,
    ScoringPlay: ScoringPlaySchema,
    Series: SeriesSchema,
  })
  .get('/:format/Games/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesModel.SchedulesParams,
    response: { 200: GamesModel.SchedulesResponse200 },
    detail: { tags: [], summary: 'Schedules', operationId: 'Schedules' },
  })
