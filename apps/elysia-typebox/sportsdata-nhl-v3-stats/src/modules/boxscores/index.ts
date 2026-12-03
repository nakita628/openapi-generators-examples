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
import { BoxscoresModel } from './model'

export const boxscores = new Elysia()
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
  .get('/:format/BoxScores/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoresModel.BoxScoresByDateParams,
    response: { 200: BoxscoresModel.BoxScoresByDateResponse200 },
    detail: { tags: [], summary: 'Box Scores by Date', operationId: 'BoxScoresByDate' },
  })
