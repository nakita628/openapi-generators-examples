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
import { Boxscorebyscoreidv3Model } from './model'

export const boxscorebyscoreidv3 = new Elysia()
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
  .get('/:format/BoxScoreByScoreIDV3/:scoreid', ({ params }) => { throw new Error('Not implemented') }, {
    params: Boxscorebyscoreidv3Model.BoxScoreByScoreidVParams,
    response: { 200: 'BoxScoreV3' },
    detail: { tags: [], summary: 'Box Score by ScoreID V3', operationId: 'BoxScoreByScoreidV' },
  })
