import { Elysia } from 'elysia'
import {
  PlaySchema,
  PlayByPlaySchema,
  PlayStatSchema,
  QuarterSchema,
  ScoreSchema,
  ScoringPlaySchema,
  StadiumSchema,
} from '../../components/schemas'
import { PlaybyplaydeltaModel } from './model'

export const playbyplaydelta = new Elysia()
  .model({
    Play: PlaySchema,
    PlayByPlay: PlayByPlaySchema,
    PlayStat: PlayStatSchema,
    Quarter: QuarterSchema,
    Score: ScoreSchema,
    ScoringPlay: ScoringPlaySchema,
    Stadium: StadiumSchema,
  })
  .get('/:format/PlayByPlayDelta/:season/:week/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlaybyplaydeltaModel.PlayByPlayDeltaParams,
    response: { 200: PlaybyplaydeltaModel.PlayByPlayDeltaResponse200 },
    detail: { tags: [], summary: 'Play By Play Delta', operationId: 'PlayByPlayDelta' },
  })
