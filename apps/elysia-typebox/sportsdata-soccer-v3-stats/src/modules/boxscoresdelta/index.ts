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
import { BoxscoresdeltaModel } from './model'

export const boxscoresdelta = new Elysia()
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
  .get('/:format/BoxScoresDelta/:date/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoresdeltaModel.BoxScoresByDateDeltaParams,
    response: { 200: BoxscoresdeltaModel.BoxScoresByDateDeltaResponse200 },
    detail: { tags: [], summary: 'Box Scores by Date Delta', operationId: 'BoxScoresByDateDelta' },
  })
