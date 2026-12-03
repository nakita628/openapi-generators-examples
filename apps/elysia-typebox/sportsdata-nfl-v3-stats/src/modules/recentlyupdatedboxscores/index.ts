import { Elysia } from 'elysia'
import {
  BoxScoreSchema,
  FantasyDefenseGameSchema,
  GameSchema,
  PlayerDefenseSchema,
  PlayerKickPuntReturnsSchema,
  PlayerKickingSchema,
  PlayerPassingSchema,
  PlayerPuntingSchema,
  PlayerReceivingSchema,
  PlayerRushingSchema,
  ScoreSchema,
  ScoringDetailSchema,
  ScoringPlaySchema,
  StadiumSchema,
} from '../../components/schemas'
import { RecentlyupdatedboxscoresModel } from './model'

export const recentlyupdatedboxscores = new Elysia()
  .model({
    BoxScore: BoxScoreSchema,
    FantasyDefenseGame: FantasyDefenseGameSchema,
    Game: GameSchema,
    PlayerDefense: PlayerDefenseSchema,
    PlayerKickPuntReturns: PlayerKickPuntReturnsSchema,
    PlayerKicking: PlayerKickingSchema,
    PlayerPassing: PlayerPassingSchema,
    PlayerPunting: PlayerPuntingSchema,
    PlayerReceiving: PlayerReceivingSchema,
    PlayerRushing: PlayerRushingSchema,
    Score: ScoreSchema,
    ScoringDetail: ScoringDetailSchema,
    ScoringPlay: ScoringPlaySchema,
    Stadium: StadiumSchema,
  })
  .get('/:format/RecentlyUpdatedBoxScores/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: RecentlyupdatedboxscoresModel.LegacyBoxScoresDeltaCurrentWeekParams,
    response: { 200: RecentlyupdatedboxscoresModel.LegacyBoxScoresDeltaCurrentWeekResponse200 },
    detail: {
      tags: [],
      summary: 'Legacy Box Scores Delta (Current Week)',
      operationId: 'LegacyBoxScoresDeltaCurrentWeek',
    },
  })
