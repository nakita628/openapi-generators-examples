import { Elysia } from 'elysia'
import {
  GameSchema,
  InningSchema,
  PitchSchema,
  PlaySchema,
  PlayByPlaySchema,
  SeriesSchema,
} from '../../components/schemas'
import { PlaybyplaydeltaModel } from './model'

export const playbyplaydelta = new Elysia()
  .model({
    Game: GameSchema,
    Inning: InningSchema,
    Pitch: PitchSchema,
    Play: PlaySchema,
    PlayByPlay: PlayByPlaySchema,
    Series: SeriesSchema,
  })
  .get('/:format/PlayByPlayDelta/:date/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlaybyplaydeltaModel.PlayByPlayDeltaParams,
    response: { 200: PlaybyplaydeltaModel.PlayByPlayDeltaResponse200 },
    detail: { tags: [], summary: 'Play By Play Delta', operationId: 'PlayByPlayDelta' },
  })
