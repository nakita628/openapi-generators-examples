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
import { BoxscoresdeltabycompetitionModel } from './model'

export const boxscoresdeltabycompetition = new Elysia()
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
  .get('/:format/BoxScoresDeltaByCompetition/:competition/:date/:minutes', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoresdeltabycompetitionModel.BoxScoresDeltaByDateByCompetitionParams,
    response: {
      200: BoxscoresdeltabycompetitionModel.BoxScoresDeltaByDateByCompetitionResponse200,
    },
    detail: {
      tags: [],
      summary: 'Box Scores Delta by Date by Competition',
      operationId: 'BoxScoresDeltaByDateByCompetition',
    },
  })
