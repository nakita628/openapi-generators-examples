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
import { LiveboxscoresModel } from './model'

export const liveboxscores = new Elysia()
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
  .get('/:format/LiveBoxScores', ({ params }) => { throw new Error('Not implemented') }, {
    params: LiveboxscoresModel.LegacyBoxScoresLiveParams,
    response: { 200: LiveboxscoresModel.LegacyBoxScoresLiveResponse200 },
    detail: { tags: [], summary: 'Legacy Box Scores Live', operationId: 'LegacyBoxScoresLive' },
  })
