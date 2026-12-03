import { Elysia } from 'elysia'
import {
  BoxScoreSchema,
  GameSchema,
  PenaltySchema,
  PeriodSchema,
  PlaySchema,
  PlayerGameSchema,
  ScoringPlaySchema,
  SeriesSchema,
  TeamGameSchema,
} from '../../components/schemas'
import { BoxscoreModel } from './model'

export const boxscore = new Elysia()
  .model({
    BoxScore: BoxScoreSchema,
    Game: GameSchema,
    Penalty: PenaltySchema,
    Period: PeriodSchema,
    Play: PlaySchema,
    PlayerGame: PlayerGameSchema,
    ScoringPlay: ScoringPlaySchema,
    Series: SeriesSchema,
    TeamGame: TeamGameSchema,
  })
  .get('/:format/BoxScore/:gameid', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoreModel.BoxScoreParams,
    response: { 200: 'BoxScore' },
    detail: { tags: [], summary: 'Box Score', operationId: 'BoxScore' },
  })
