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
import { BoxscoreModel } from './model'

export const boxscore = new Elysia()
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
  .get('/:format/BoxScore/:gameid', ({ params }) => { throw new Error('Not implemented') }, {
    params: BoxscoreModel.BoxScoreParams,
    response: { 200: 'BoxScore' },
    detail: { tags: [], summary: 'Box Score', operationId: 'BoxScore' },
  })
