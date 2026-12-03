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
import { Boxscoresdeltav3Model } from './model'

export const boxscoresdeltav3 = new Elysia()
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
  .get('/:format/BoxScoresDeltaV3/:season/:week/:playerstoinclude/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: Boxscoresdeltav3Model.BoxScoresDeltaVParams,
    response: { 200: Boxscoresdeltav3Model.BoxScoresDeltaVResponse200 },
    detail: {
      tags: [],
      summary: 'Box Scores Delta V3',
      description:
        'This method returns all box scores for a given season and week, but only returns player stats that have changed in the last X minutes. You can also filter by type of player stats to include, such as traditional fantasy players, IDP players or all players.',
      operationId: 'BoxScoresDeltaV',
    },
  })
