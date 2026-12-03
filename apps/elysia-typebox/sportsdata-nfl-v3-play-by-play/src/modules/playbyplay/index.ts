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
import { PlaybyplayModel } from './model'

export const playbyplay = new Elysia()
  .model({
    Play: PlaySchema,
    PlayByPlay: PlayByPlaySchema,
    PlayStat: PlayStatSchema,
    Quarter: QuarterSchema,
    Score: ScoreSchema,
    ScoringPlay: ScoringPlaySchema,
    Stadium: StadiumSchema,
  })
  .get('/:format/PlayByPlay/:season/:week/:hometeam', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlaybyplayModel.PlayByPlayParams,
    response: { 200: 'PlayByPlay' },
    detail: { tags: [], summary: 'Play By Play', operationId: 'PlayByPlay' },
  })
