import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const QuarterSchema = type({
  'AwayScore?': 'number.integer | null',
  'GameID?': 'number.integer',
  'HomeScore?': 'number.integer | null',
  'Name?': 'string | null',
  'Number?': 'number.integer',
  'QuarterID?': 'number.integer',
})

export type Quarter = typeof QuarterSchema.infer

export const SeriesSchema = type({
  'AwayTeamWins?': 'number.integer',
  'GameNumber?': 'number.integer',
  'HomeTeamWins?': 'number.integer',
  'MaxLength?': 'number.integer',
})

export type Series = typeof SeriesSchema.infer

export const GameSchema = type({
  'AlternateID?': 'number.integer | null',
  'Attendance?': 'number.integer | null',
  'AwayRotationNumber?': 'number.integer | null',
  'AwayTeam?': 'string | null',
  'AwayTeamID?': 'number.integer',
  'AwayTeamMoneyLine?': 'number.integer | null',
  'AwayTeamScore?': 'number.integer | null',
  'Channel?': 'string | null',
  'CrewChiefID?': 'number.integer | null',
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
  'IsClosed?': 'boolean',
  'LastPlay?': 'string | null',
  'NeutralVenue?': 'boolean | null',
  'OverPayout?': 'number.integer | null',
  'OverUnder?': 'number | null',
  'PointSpread?': 'number | null',
  'PointSpreadAwayTeamMoneyLine?': 'number.integer | null',
  'PointSpreadHomeTeamMoneyLine?': 'number.integer | null',
  'Quarter?': 'string | null',
  'Quarters?': type(QuarterSchema).array(),
  'RefereeID?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'SeriesInfo?': SeriesSchema,
  'StadiumID?': 'number.integer | null',
  'Status?': 'string | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
  'UmpireID?': 'number.integer | null',
  'UnderPayout?': 'number.integer | null',
  'Updated?': 'string | null',
})

export type Game = typeof GameSchema.infer

export const PlaySchema = type({
  'AssistedByPlayerID?': 'number.integer | null',
  'AwayPlayerID?': 'number.integer | null',
  'AwayTeamScore?': 'number.integer | null',
  'BaselineOffsetPercentage?': 'number | null',
  'BlockedByPlayerID?': 'number.integer | null',
  'Category?': 'string | null',
  'Coordinates?': 'string | null',
  'Created?': 'string | null',
  'Description?': 'string | null',
  'FastBreak?': 'boolean | null',
  'HomePlayerID?': 'number.integer | null',
  'HomeTeamScore?': 'number.integer | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'PlayID?': 'number.integer',
  'PlayerID?': 'number.integer | null',
  'Points?': 'number.integer | null',
  'PotentialPoints?': 'number.integer | null',
  'QuarterID?': 'number.integer',
  'QuarterName?': 'string | null',
  'ReceivingPlayerID?': 'number.integer | null',
  'ReceivingTeam?': 'string | null',
  'ReceivingTeamID?': 'number.integer | null',
  'Sequence?': 'number.integer',
  'ShotMade?': 'boolean | null',
  'SideOfBasket?': 'string | null',
  'SidelineOffsetPercentage?': 'number | null',
  'StolenByPlayerID?': 'number.integer | null',
  'SubstituteInPlayerID?': 'number.integer | null',
  'SubstituteOutPlayerID?': 'number.integer | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
  'Type?': 'string | null',
  'Updated?': 'string | null',
})

export type Play = typeof PlaySchema.infer

export const PlayByPlaySchema = type({
  'Game?': GameSchema,
  'Plays?': type(PlaySchema).array(),
  'Quarters?': type(QuarterSchema).array(),
})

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
