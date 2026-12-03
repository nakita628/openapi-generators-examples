import { Elysia } from 'elysia'
import {
  DfsSlateSchema,
  DfsSlateGameSchema,
  DfsSlatePlayerSchema,
  GameSchema,
  PlayoffAggregateScoreSchema,
} from '../../components/schemas'
import { DfsslatesbydateModel } from './model'

export const dfsslatesbydate = new Elysia()
  .model({
    DfsSlate: DfsSlateSchema,
    DfsSlateGame: DfsSlateGameSchema,
    DfsSlatePlayer: DfsSlatePlayerSchema,
    Game: GameSchema,
    PlayoffAggregateScore: PlayoffAggregateScoreSchema,
  })
  .get('/:format/DfsSlatesByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: DfsslatesbydateModel.DfsSlatesByDateParams,
    response: { 200: DfsslatesbydateModel.DfsSlatesByDateResponse200 },
    detail: { tags: [], summary: 'Dfs Slates By Date', operationId: 'DfsSlatesByDate' },
  })
