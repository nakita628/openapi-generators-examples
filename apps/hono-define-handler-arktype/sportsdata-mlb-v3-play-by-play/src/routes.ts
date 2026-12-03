import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const InningSchema = type({
  'AwayTeamRuns?': 'number.integer | null',
  'GameID?': 'number.integer',
  'HomeTeamRuns?': 'number.integer | null',
  'InningID?': 'number.integer',
  'InningNumber?': 'number.integer',
})

export type Inning = typeof InningSchema.infer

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
  'AwayTeamErrors?': 'number.integer | null',
  'AwayTeamHits?': 'number.integer | null',
  'AwayTeamID?': 'number.integer',
  'AwayTeamMoneyLine?': 'number.integer | null',
  'AwayTeamProbablePitcherID?': 'number.integer | null',
  'AwayTeamRuns?': 'number.integer | null',
  'AwayTeamStartingPitcher?': 'string | null',
  'AwayTeamStartingPitcherID?': 'number.integer | null',
  'Balls?': 'number.integer | null',
  'Channel?': 'string | null',
  'CurrentHitter?': 'string | null',
  'CurrentHitterID?': 'number.integer | null',
  'CurrentHittingTeamID?': 'number.integer | null',
  'CurrentPitcher?': 'string | null',
  'CurrentPitcherID?': 'number.integer | null',
  'CurrentPitchingTeamID?': 'number.integer | null',
  'DateTime?': 'string | null',
  'DateTimeUTC?': 'string | null',
  'Day?': 'string | null',
  'DueUpHitterID1?': 'number.integer | null',
  'DueUpHitterID2?': 'number.integer | null',
  'DueUpHitterID3?': 'number.integer | null',
  'ForecastDescription?': 'string | null',
  'ForecastTempHigh?': 'number.integer | null',
  'ForecastTempLow?': 'number.integer | null',
  'ForecastWindChill?': 'number.integer | null',
  'ForecastWindDirection?': 'number.integer | null',
  'ForecastWindSpeed?': 'number.integer | null',
  'GameEndDateTime?': 'string | null',
  'GameID?': 'number.integer',
  'GlobalAwayTeamID?': 'number.integer',
  'GlobalGameID?': 'number.integer',
  'GlobalHomeTeamID?': 'number.integer',
  'HomeRotationNumber?': 'number.integer | null',
  'HomeTeam?': 'string | null',
  'HomeTeamErrors?': 'number.integer | null',
  'HomeTeamHits?': 'number.integer | null',
  'HomeTeamID?': 'number.integer',
  'HomeTeamMoneyLine?': 'number.integer | null',
  'HomeTeamProbablePitcherID?': 'number.integer | null',
  'HomeTeamRuns?': 'number.integer | null',
  'HomeTeamStartingPitcher?': 'string | null',
  'HomeTeamStartingPitcherID?': 'number.integer | null',
  'Inning?': 'number.integer | null',
  'InningDescription?': 'string | null',
  'InningHalf?': 'string | null',
  'Innings?': type(InningSchema).array(),
  'IsClosed?': 'boolean',
  'LastPlay?': 'string | null',
  'LosingPitcher?': 'string | null',
  'LosingPitcherID?': 'number.integer | null',
  'NeutralVenue?': 'boolean | null',
  'Outs?': 'number.integer | null',
  'OverPayout?': 'number.integer | null',
  'OverUnder?': 'number | null',
  'PointSpread?': 'number | null',
  'PointSpreadAwayTeamMoneyLine?': 'number.integer | null',
  'PointSpreadHomeTeamMoneyLine?': 'number.integer | null',
  'RescheduledFromGameID?': 'number.integer | null',
  'RescheduledGameID?': 'number.integer | null',
  'RunnerOnFirst?': 'boolean | null',
  'RunnerOnSecond?': 'boolean | null',
  'RunnerOnThird?': 'boolean | null',
  'SavingPitcher?': 'string | null',
  'SavingPitcherID?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'SeriesInfo?': SeriesSchema,
  'StadiumID?': 'number.integer | null',
  'Status?': 'string | null',
  'Strikes?': 'number.integer | null',
  'UnderPayout?': 'number.integer | null',
  'Updated?': 'string | null',
  'WinningPitcher?': 'string | null',
  'WinningPitcherID?': 'number.integer | null',
})

export type Game = typeof GameSchema.infer

export const PitchSchema = type({
  'Ball?': 'boolean | null',
  'BallsBeforePitch?': 'number.integer | null',
  'Foul?': 'boolean | null',
  'HitterID?': 'number.integer | null',
  'Looking?': 'boolean | null',
  'Outs?': 'number.integer | null',
  'PitchID?': 'number.integer',
  'PitchNumberThisAtBat?': 'number.integer | null',
  'PitcherID?': 'number.integer | null',
  'PlayID?': 'number.integer',
  'Strike?': 'boolean | null',
  'StrikesBeforePitch?': 'number.integer | null',
  'Swinging?': 'boolean | null',
})

export type Pitch = typeof PitchSchema.infer

export const PlaySchema = type({
  'AtBat?': 'boolean | null',
  'AwayTeamRuns?': 'number.integer | null',
  'Balls?': 'number.integer | null',
  'Description?': 'string | null',
  'Error?': 'boolean | null',
  'Hit?': 'boolean | null',
  'HitterBatHand?': 'string | null',
  'HitterID?': 'number.integer | null',
  'HitterName?': 'string | null',
  'HitterPosition?': 'string | null',
  'HitterTeamID?': 'number.integer | null',
  'HomeTeamRuns?': 'number.integer | null',
  'InningBatterNumber?': 'number.integer | null',
  'InningHalf?': 'string | null',
  'InningID?': 'number.integer',
  'InningNumber?': 'number.integer | null',
  'NumberOfOutsOnPlay?': 'number.integer | null',
  'Out?': 'boolean | null',
  'Outs?': 'number.integer | null',
  'PitchNumberThisAtBat?': 'number.integer | null',
  'PitcherID?': 'number.integer | null',
  'PitcherName?': 'string | null',
  'PitcherTeamID?': 'number.integer | null',
  'PitcherThrowHand?': 'string | null',
  'Pitches?': type(PitchSchema).array(),
  'PlayID?': 'number.integer',
  'PlayNumber?': 'number.integer | null',
  'Result?': 'string | null',
  'Runner1ID?': 'number.integer | null',
  'Runner2ID?': 'number.integer | null',
  'Runner3ID?': 'number.integer | null',
  'RunsBattedIn?': 'number.integer | null',
  'Sacrifice?': 'boolean | null',
  'Strikeout?': 'boolean | null',
  'Strikes?': 'number.integer | null',
  'Updated?': 'string | null',
  'Walk?': 'boolean | null',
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
