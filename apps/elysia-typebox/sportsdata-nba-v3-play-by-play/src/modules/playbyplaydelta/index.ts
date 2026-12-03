import { Elysia } from 'elysia'
import {
  GameSchema,
  PlaySchema,
  PlayByPlaySchema,
  QuarterSchema,
  SeriesSchema,
} from '../../components/schemas'
import { PlaybyplaydeltaModel } from './model'

export const playbyplaydelta = new Elysia()
  .model({
    Game: GameSchema,
    Play: PlaySchema,
    PlayByPlay: PlayByPlaySchema,
    Quarter: QuarterSchema,
    Series: SeriesSchema,
  })
  .get('/:format/PlayByPlayDelta/:date/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlaybyplaydeltaModel.PlayByPlayDeltaParams,
    response: { 200: PlaybyplaydeltaModel.PlayByPlayDeltaResponse200 },
    detail: { tags: [], summary: 'Play By Play Delta', operationId: 'PlayByPlayDelta' },
  })
