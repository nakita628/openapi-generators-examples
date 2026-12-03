import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PenaltySchema = type({
  'BenchPenaltyServedByPlayerID?': 'number.integer | null',
  'Description?': 'string | null',
  'DrawnByPlayerID?': 'number.integer | null',
  'DrawnByTeamID?': 'number.integer | null',
  'IsBenchPenalty?': 'boolean | null',
  'PenalizedPlayerID?': 'number.integer | null',
  'PenalizedTeamID?': 'number.integer | null',
  'PenaltyID?': 'number.integer',
  'PenaltyMinutes?': 'number.integer | null',
  'PeriodID?': 'number.integer',
  'Sequence?': 'number.integer | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
})

export type Penalty = typeof PenaltySchema.infer

export const ScoringPlaySchema = type({
  'AllowedByTeamID?': 'number.integer | null',
  'AssistedByPlayerID1?': 'number.integer | null',
  'AssistedByPlayerID2?': 'number.integer | null',
  'AwayTeamScore?': 'number.integer | null',
  'EmptyNet?': 'boolean | null',
  'HomeTeamScore?': 'number.integer | null',
  'PeriodID?': 'number.integer',
  'PowerPlay?': 'boolean | null',
  'ScoredByPlayerID?': 'number.integer | null',
  'ScoredByTeamID?': 'number.integer | null',
  'ScoringPlayID?': 'number.integer',
  'Sequence?': 'number.integer | null',
  'ShortHanded?': 'boolean | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
})

export type ScoringPlay = typeof ScoringPlaySchema.infer

export const PeriodSchema = type({
  'AwayScore?': 'number.integer | null',
  'GameID?': 'number.integer',
  'HomeScore?': 'number.integer | null',
  'Name?': 'string | null',
  'Penalties?': type(PenaltySchema).array(),
  'PeriodID?': 'number.integer',
  'ScoringPlays?': type(ScoringPlaySchema).array(),
})

export type Period = typeof PeriodSchema.infer

export const SeriesSchema = type({
  'AwayTeamWins?': 'number.integer',
  'GameNumber?': 'number.integer',
  'HomeTeamWins?': 'number.integer',
  'MaxLength?': 'number.integer',
})

export type Series = typeof SeriesSchema.infer

export const GameSchema = type({
  'Attendance?': 'number.integer | null',
  'AwayRotationNumber?': 'number.integer | null',
  'AwayTeam?': 'string | null',
  'AwayTeamID?': 'number.integer',
  'AwayTeamMoneyLine?': 'number.integer | null',
  'AwayTeamScore?': 'number.integer | null',
  'Channel?': 'string | null',
  'DateTime?': 'string | null',
  'DateTimeUTC?': 'string | null',
  'Day?': 'string | null',
  'GameEndDateTime?': 'string | null',
  'GameID?': 'number.integer',
  'GlobalAwayTeamID?': 'number.integer',
  'GlobalGameID?': 'number.integer',
  'GlobalHomeTeamID?': 'number.integer',
  'HomeRotationNumber?': 'number.integer | null',
  'HomeTeam?': 'string | null',
  'HomeTeamID?': 'number.integer',
  'HomeTeamMoneyLine?': 'number.integer | null',
  'HomeTeamScore?': 'number.integer | null',
  'IsClosed?': 'boolean | null',
  'LastPlay?': 'string | null',
  'NeutralVenue?': 'boolean | null',
  'OverPayout?': 'number.integer | null',
  'OverUnder?': 'number | null',
  'Period?': 'string | null',
  'Periods?': type(PeriodSchema).array(),
  'PointSpread?': 'number | null',
  'PointSpreadAwayTeamMoneyLine?': 'number.integer | null',
  'PointSpreadHomeTeamMoneyLine?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'SeriesInfo?': SeriesSchema,
  'StadiumID?': 'number.integer | null',
  'Status?': 'string | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
  'UnderPayout?': 'number.integer | null',
  'Updated?': 'string | null',
})

export type Game = typeof GameSchema.infer

export const PlaySchema = type({
  'AwayTeamScore?': 'number.integer | null',
  'Category?': 'string | null',
  'ClockMinutes?': 'number.integer | null',
  'ClockSeconds?': 'number.integer | null',
  'Created?': 'string | null',
  'Description?': 'string | null',
  'FirstAssistedByPlayerID?': 'number.integer | null',
  'HomeTeamScore?': 'number.integer | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'OpposingPlayerID?': 'number.integer | null',
  'PeriodID?': 'number.integer',
  'PeriodName?': 'string | null',
  'PlayID?': 'number.integer',
  'PlayerID?': 'number.integer | null',
  'PowerPlayTeam?': 'string | null',
  'PowerPlayTeamID?': 'number.integer | null',
  'SecondAssistedByPlayerID?': 'number.integer | null',
  'Sequence?': 'number.integer',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'Type?': 'string | null',
  'Updated?': 'string | null',
})

export type Play = typeof PlaySchema.infer

export const PlayByPlaySchema = type({ 'Game?': GameSchema, 'Plays?': type(PlaySchema).array() })

export type PlayByPlay = typeof PlayByPlaySchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatPlayByPlayGameidHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", gameid: 'string' })['~standard'] },
  response: { '~standard': PlayByPlaySchema['~standard'] },
})

export const getFormatPlayByPlayDeltaDateMinutesHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", date: 'string', minutes: 'string' })['~standard'],
  },
  response: { '~standard': type(PlayByPlaySchema).array()['~standard'] },
})
