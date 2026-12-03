import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const PlayStatSchema = Schema.Struct({
  AssistedTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlockedKickReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  BlockedKickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlockedKickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlockedKicks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Direction: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ExtraPointsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExtraPointsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExtraPointsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumbleReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumbleReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Fumbles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumblesForced: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InterceptionReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  InterceptionReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Interceptions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickoffTouchbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickoffYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Kickoffs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PassesDefended: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingCompletions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingInterceptions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingSackYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingSacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Penalties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayStatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PuntReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntTouchbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Punts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ReceivingTargets: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ReceivingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ReceivingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Receptions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SackYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Sacks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Safeties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SoloTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TwoPointConversionAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  TwoPointConversionPasses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointConversionReceptions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  TwoPointConversionReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointConversionRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type PlayStat = Schema.Schema.Type<typeof PlayStatSchema>

export const ScoringPlaySchema = Schema.Struct({
  AwayScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Quarter: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ScoreID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoringPlayID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Sequence: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeRemaining: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ScoringPlay = Schema.Schema.Type<typeof ScoringPlaySchema>

export const PlaySchema = Schema.Struct({
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Distance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Down: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsScoringPlay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayStats: Schema.optionalKey(Schema.Array(PlayStatSchema)),
  PlayTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuarterID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  QuarterName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ScoringPlay: Schema.optionalKey(ScoringPlaySchema),
  Sequence: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeRemainingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeRemainingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YardLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YardLineTerritory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YardsGained: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YardsToEndZone: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Play = Schema.Schema.Type<typeof PlaySchema>

export const QuarterSchema = Schema.Struct({
  AwayTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  QuarterID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoreID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Quarter = Schema.Schema.Type<typeof QuarterSchema>

export const StadiumSchema = Schema.Struct({
  Capacity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayingSurface: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StadiumID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  State: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Stadium = Schema.Schema.Type<typeof StadiumSchema>

export const ScoreSchema = Schema.Struct({
  Attendance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AwayRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreOvertime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTimeouts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Canceled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Channel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Closed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTimeUTC: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Distance: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Down: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DownAndDistance: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ForecastDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ForecastTempHigh: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastTempLow: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindChill: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameEndDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalAwayTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalHomeTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Has1stQuarterStarted: Schema.optionalKey(Schema.Boolean),
  Has2ndQuarterStarted: Schema.optionalKey(Schema.Boolean),
  Has3rdQuarterStarted: Schema.optionalKey(Schema.Boolean),
  Has4thQuarterStarted: Schema.optionalKey(Schema.Boolean),
  HasStarted: Schema.optionalKey(Schema.Boolean),
  HomeRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreOvertime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTimeouts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsInProgress: Schema.optionalKey(Schema.Boolean),
  IsOver: Schema.optionalKey(Schema.Boolean),
  IsOvertime: Schema.optionalKey(Schema.Boolean),
  LastPlay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LastUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NeutralVenue: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  OverPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpreadAwayTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  PointSpreadHomeTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Possession: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Quarter: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuarterDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RedZone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RefereeID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoreID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StadiumDetails: Schema.optionalKey(StadiumSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeRemaining: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UnderPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  YardLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YardLineTerritory: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Score = Schema.Schema.Type<typeof ScoreSchema>

export const PlayByPlaySchema = Schema.Struct({
  Plays: Schema.optionalKey(Schema.Array(PlaySchema)),
  Quarters: Schema.optionalKey(Schema.Array(QuarterSchema)),
  Score: Schema.optionalKey(ScoreSchema),
})

export type PlayByPlay = Schema.Schema.Type<typeof PlayByPlaySchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatPlayByPlaySeasonWeekHometeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      week: Schema.String,
      hometeam: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayByPlaySchema),
})

export const getFormatPlayByPlayDeltaSeasonWeekMinutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      week: Schema.String,
      minutes: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayByPlaySchema)),
})

export const getFormatSimulatedPlayByPlayNumberofplaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      numberofplays: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayByPlaySchema)),
})
