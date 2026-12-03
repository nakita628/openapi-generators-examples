import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const TeamSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  ApRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CoachesRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Conference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ConferenceID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayoffRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RankSeason: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RankSeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RankWeek: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  School: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ShortDisplayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StadiumID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamLogoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const ConferenceSchema = Schema.Struct({
  ConferenceID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ConferenceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DivisionName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Teams: Schema.optionalKey(Schema.Array(TeamSchema)),
})

export type Conference = Schema.Schema.Type<typeof ConferenceSchema>

export const PeriodSchema = Schema.Struct({
  AwayScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PeriodID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Period = Schema.Schema.Type<typeof PeriodSchema>

export const StadiumSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Dome: Schema.optionalKey(Schema.Boolean),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StadiumID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  State: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Stadium = Schema.Schema.Type<typeof StadiumSchema>

export const GameSchema = Schema.Struct({
  Attendance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPointSpreadPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Channel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTimeUTC: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Distance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Down: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameEndDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalAwayTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalGameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalHomeTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomePointSpreadPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  NeutralVenue: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  OverPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Period: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Periods: Schema.optionalKey(Schema.Array(PeriodSchema)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Possession: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Stadium: Schema.optionalKey(StadiumSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeRemainingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeRemainingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UnderPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Week: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YardLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YardLineTerritory: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const PlayerSchema = Schema.Struct({
  BirthCity: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthState: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Class: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Jersey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const SeasonSchema = Schema.Struct({
  ApiSeason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ApiWeek: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  EndYear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartYear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const TeamGameSchema = Schema.Struct({
  AssistedTackles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ExtraPointsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ExtraPointsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsLongestMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstDowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumbleReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fumbles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InterceptionReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InterceptionReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Interceptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  KickReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassesDefended: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingCompletionPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingCompletions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingInterceptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingYardsPerCompletion: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Penalties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Punts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  QuarterbackHurries: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingYardsPerReception: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Receptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RushingLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RushingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RushingYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RushingYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Sacks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Score: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SoloTackles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeOfPossessionMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeOfPossessionSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Week: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TeamGame = Schema.Schema.Type<typeof TeamGameSchema>

export const TeamSeasonSchema = Schema.Struct({
  AssistedTackles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ConferenceLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferencePointsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferencePointsFor: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DivisionRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExtraPointsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ExtraPointsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsLongestMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstDowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumbleReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fumbles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InterceptionReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InterceptionReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Interceptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassesDefended: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingCompletionPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingCompletions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingInterceptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingYardsPerCompletion: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Penalties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PointsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PointsFor: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Punts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  QuarterbackHurries: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingYardsPerReception: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Receptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RoadLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RoadWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RushingLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RushingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RushingYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RushingYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Sacks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Score: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SoloTackles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Streak: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeOfPossessionMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeOfPossessionSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TeamSeason = Schema.Schema.Type<typeof TeamSeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAreAnyGamesInProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
})

export const getFormatCurrentSeasonDetailsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeasonSchema),
})

export const getFormatCurrentSeasonTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.String)),
})

export const getFormatCurrentWeekHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatGamesByWeekSeasonWeekHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      week: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatInjuredPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatLeagueHierarchyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ConferenceSchema)),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.Literals(['XML', 'JSON']), playerid: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['XML', 'JSON']) })),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.Literals(['XML', 'JSON']), team: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatStadiumsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StadiumSchema)),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      teamid: Schema.String,
      numberofgames: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)),
})

export const getFormatTeamGameStatsByWeekSeasonWeekHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      week: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)),
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSeasonSchema)),
})

export const getFormatTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})
