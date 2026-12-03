import { Elysia } from 'elysia'
import {
  GameSchema,
  PlaySchema,
  PlayByPlaySchema,
  QuarterSchema,
  SeriesSchema,
} from '../../components/schemas'
import { PlaybyplayModel } from './model'

export const playbyplay = new Elysia()
  .model({
    Game: GameSchema,
    Play: PlaySchema,
    PlayByPlay: PlayByPlaySchema,
    Quarter: QuarterSchema,
    Series: SeriesSchema,
  })
  .get('/:format/PlayByPlay/:gameid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlaybyplayModel.PlayByPlayParams,
    response: { 200: 'PlayByPlay' },
    detail: { tags: [], summary: 'Play By Play', operationId: 'PlayByPlay' },
  })
