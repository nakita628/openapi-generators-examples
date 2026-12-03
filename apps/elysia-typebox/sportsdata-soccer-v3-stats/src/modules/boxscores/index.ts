import { Elysia } from 'elysia'
import {
  BookingSchema,
  BoxScoreSchema,
  CoachSchema,
  GameSchema,
  GoalSchema,
  LineupSchema,
  PenaltyShootoutSchema,
  PlayerGameSchema,
  PlayoffAggregateScoreSchema,
  RefereeSchema,
  TeamGameSchema,
} from '../../components/schemas'
import { BoxscoresModel } from './model'

export const boxscores = new Elysia()
  .model({
    Booking: BookingSchema,
    BoxScore: BoxScoreSchema,
    Coach: CoachSchema,
    Game: GameSchema,
    Goal: GoalSchema,
    Lineup: LineupSchema,
    PenaltyShootout: PenaltyShootoutSchema,
    PlayerGame: PlayerGameSchema,
    PlayoffAggregateScore: PlayoffAggregateScoreSchema,
    Referee: RefereeSchema,
    TeamGame: TeamGameSchema,
  })
  .get('/:format/BoxScores/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoresModel.BoxScoresByDateParams,
    response: { 200: BoxscoresModel.BoxScoresByDateResponse200 },
    detail: { tags: [], summary: 'Box Scores by Date', operationId: 'BoxScoresByDate' },
  })
