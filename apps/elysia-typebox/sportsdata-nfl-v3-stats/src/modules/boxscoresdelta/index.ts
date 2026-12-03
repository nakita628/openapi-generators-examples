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
import { BoxscoresdeltaModel } from './model'

export const boxscoresdelta = new Elysia()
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
  .get('/:format/BoxScoresDelta/:season/:week/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoresdeltaModel.LegacyBoxScoresDeltaParams,
    response: { 200: BoxscoresdeltaModel.LegacyBoxScoresDeltaResponse200 },
    detail: {
      tags: [],
      summary: 'Legacy Box Scores Delta',
      description:
        'This method returns all box scores for a given season and week, but only returns player stats that have changed in the last X minutes.',
      operationId: 'LegacyBoxScoresDelta',
    },
  })
