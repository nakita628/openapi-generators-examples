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
import { BoxscoreModel } from './model'

export const boxscore = new Elysia()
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
  .get('/:format/BoxScore/:season/:week/:hometeam', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoreModel.LegacyBoxScoreParams,
    response: { 200: 'BoxScore' },
    detail: { tags: [], summary: 'Legacy Box Score', operationId: 'LegacyBoxScore' },
  })
