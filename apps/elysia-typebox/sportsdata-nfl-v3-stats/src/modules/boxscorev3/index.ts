import { Elysia } from 'elysia'
import {
  BoxScoreV3Schema,
  FantasyDefenseGameSchema,
  PlayerGameSchema,
  QuarterSchema,
  ScoreSchema,
  ScoringDetailSchema,
  ScoringPlaySchema,
  StadiumSchema,
  TeamGameSchema,
} from '../../components/schemas'
import { Boxscorev3Model } from './model'

export const boxscorev3 = new Elysia()
  .model({
    BoxScoreV3: BoxScoreV3Schema,
    FantasyDefenseGame: FantasyDefenseGameSchema,
    PlayerGame: PlayerGameSchema,
    Quarter: QuarterSchema,
    Score: ScoreSchema,
    ScoringDetail: ScoringDetailSchema,
    ScoringPlay: ScoringPlaySchema,
    Stadium: StadiumSchema,
    TeamGame: TeamGameSchema,
  })
  .get('/:format/BoxScoreV3/:season/:week/:hometeam', ({ params }) => { throw new Error('Not implemented') }, {
    params: Boxscorev3Model.BoxScoreVParams,
    response: { 200: 'BoxScoreV3' },
    detail: { tags: [], summary: 'Box Score V3', operationId: 'BoxScoreV' },
  })
