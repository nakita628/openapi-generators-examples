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
import { BoxscoresbycompetitionModel } from './model'

export const boxscoresbycompetition = new Elysia()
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
  .get('/:format/BoxScoresByCompetition/:competition/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoresbycompetitionModel.BoxScoresByDateByCompetitionParams,
    response: { 200: BoxscoresbycompetitionModel.BoxScoresByDateByCompetitionResponse200 },
    detail: {
      tags: [],
      summary: 'Box Scores by Date by Competition',
      operationId: 'BoxScoresByDateByCompetition',
    },
  })
