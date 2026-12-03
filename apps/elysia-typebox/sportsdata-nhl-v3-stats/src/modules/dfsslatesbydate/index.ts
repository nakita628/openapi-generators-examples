import { Elysia } from 'elysia'
import {
  DfsSlateSchema,
  DfsSlateGameSchema,
  DfsSlatePlayerSchema,
  GameSchema,
  PenaltySchema,
  PeriodSchema,
  ScoringPlaySchema,
  SeriesSchema,
} from '../../components/schemas'
import { DfsslatesbydateModel } from './model'

export const dfsslatesbydate = new Elysia()
  .model({
    DfsSlate: DfsSlateSchema,
    DfsSlateGame: DfsSlateGameSchema,
    DfsSlatePlayer: DfsSlatePlayerSchema,
    Game: GameSchema,
    Penalty: PenaltySchema,
    Period: PeriodSchema,
    ScoringPlay: ScoringPlaySchema,
    Series: SeriesSchema,
  })
  .get('/:format/DfsSlatesByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: DfsslatesbydateModel.DfsSlatesByDateParams,
    response: { 200: DfsslatesbydateModel.DfsSlatesByDateResponse200 },
    detail: { tags: [], summary: 'DFS Slates by Date', operationId: 'DfsSlatesByDate' },
  })
