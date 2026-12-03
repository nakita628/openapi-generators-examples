import { Elysia } from 'elysia'
import {
  GameSchema,
  PenaltySchema,
  PeriodSchema,
  PlaySchema,
  PlayByPlaySchema,
  ScoringPlaySchema,
  SeriesSchema,
} from '../../components/schemas'
import { PlaybyplayModel } from './model'

export const playbyplay = new Elysia()
  .model({
    Game: GameSchema,
    Penalty: PenaltySchema,
    Period: PeriodSchema,
    Play: PlaySchema,
    PlayByPlay: PlayByPlaySchema,
    ScoringPlay: ScoringPlaySchema,
    Series: SeriesSchema,
  })
  .get('/:format/PlayByPlay/:gameid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlaybyplayModel.PlayByPlayParams,
    response: { 200: 'PlayByPlay' },
    detail: { tags: [], summary: 'Play By Play', operationId: 'PlayByPlay' },
  })
