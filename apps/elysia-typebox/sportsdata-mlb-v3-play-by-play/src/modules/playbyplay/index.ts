import { Elysia } from 'elysia'
import {
  GameSchema,
  InningSchema,
  PitchSchema,
  PlaySchema,
  PlayByPlaySchema,
  SeriesSchema,
} from '../../components/schemas'
import { PlaybyplayModel } from './model'

export const playbyplay = new Elysia()
  .model({
    Game: GameSchema,
    Inning: InningSchema,
    Pitch: PitchSchema,
    Play: PlaySchema,
    PlayByPlay: PlayByPlaySchema,
    Series: SeriesSchema,
  })
  .get('/:format/PlayByPlay/:gameid', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlaybyplayModel.PlayByPlayParams,
    response: { 200: 'PlayByPlay' },
    detail: { tags: [], summary: 'Play By Play', operationId: 'PlayByPlay' },
  })
