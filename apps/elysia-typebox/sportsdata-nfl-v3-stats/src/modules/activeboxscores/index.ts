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
import { ActiveboxscoresModel } from './model'

export const activeboxscores = new Elysia()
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
  .get('/:format/ActiveBoxScores', ({ params }) => { throw new Error('Not implemented') }, {
    params: ActiveboxscoresModel.LegacyBoxScoresActiveParams,
    response: { 200: ActiveboxscoresModel.LegacyBoxScoresActiveResponse200 },
    detail: {
      tags: [],
      summary: 'Legacy Box Scores Active',
      description:
        'This method returns box scores for all games that are either in-progress or have been updated within the last 30 minutes.',
      operationId: 'LegacyBoxScoresActive',
    },
  })
