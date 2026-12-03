import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const PeriodSchema = Schema.Struct({
  AwayScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PeriodID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Period = Schema.Schema.Type<typeof PeriodSchema>

export const StadiumSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  Address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Capacity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StadiumID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  State: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Stadium = Schema.Schema.Type<typeof StadiumSchema>

export const GameSchema = Schema.Struct({
  Attendance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPointSpreadPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamPreviousGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamPreviousGlobalGameID: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamSeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BottomTeamPreviousGameId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Bracket: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Channel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTimeUTC: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameEndDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalAwayTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalHomeTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePointSpreadPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamPreviousGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamPreviousGlobalGameID: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamSeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  NeutralVenue: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  OverPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Period: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Periods: Schema.optionalKey(Schema.Array(PeriodSchema)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Round: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Stadium: Schema.optionalKey(StadiumSchema),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeRemainingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeRemainingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TopTeamPreviousGameId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TournamentDisplayOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TournamentDisplayOrderForHomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TournamentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UnderPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const PlayerGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DraftKingsPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FanDuelPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDataSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPositionRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsageRatePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  YahooPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerGame = Schema.Schema.Type<typeof PlayerGameSchema>

export const TeamGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ConferenceLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Possessions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsageRatePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TeamGame = Schema.Schema.Type<typeof TeamGameSchema>

export const BoxScoreSchema = Schema.Struct({
  Game: Schema.optionalKey(GameSchema),
  Periods: Schema.optionalKey(Schema.Array(PeriodSchema)),
  PlayerGames: Schema.optionalKey(Schema.Array(PlayerGameSchema)),
  TeamGames: Schema.optionalKey(Schema.Array(TeamGameSchema)),
})

export type BoxScore = Schema.Schema.Type<typeof BoxScoreSchema>

export const TeamSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  ApRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Conference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ConferenceID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  School: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ShortDisplayName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Stadium: Schema.optionalKey(StadiumSchema),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamLogoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const ConferenceSchema = Schema.Struct({
  ConferenceID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Teams: Schema.optionalKey(Schema.Array(TeamSchema)),
})

export type Conference = Schema.Schema.Type<typeof ConferenceSchema>

export const PlayerSchema = Schema.Struct({
  BirthCity: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthState: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Class: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyAlarmPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HighSchool: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Jersey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RotoWirePlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RotoworldPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SportRadarPlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const PlayerGameProjectionSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DraftKingsPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FanDuelPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDataSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPositionRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsageRatePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  YahooPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerGameProjection = Schema.Schema.Type<typeof PlayerGameProjectionSchema>

export const PlayerSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsageRatePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type PlayerSeason = Schema.Schema.Type<typeof PlayerSeasonSchema>

export const SeasonSchema = Schema.Struct({
  ApiSeason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  EndYear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PostSeasonStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RegularSeasonStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartYear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const TeamSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ConferenceLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FreeThrowsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Possessions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TwoPointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsageRatePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TeamSeason = Schema.Schema.Type<typeof TeamSeasonSchema>

export const TournamentSchema = Schema.Struct({
  Games: Schema.optionalKey(Schema.Array(GameSchema)),
  LeftBottomBracketConference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LeftTopBracketConference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Location: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RightBottomBracketConference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RightTopBracketConference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TournamentID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Tournament = Schema.Schema.Type<typeof TournamentSchema>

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

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      gameid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(BoxScoreSchema),
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)),
})

export const getFormatBoxScoresDeltaDateMinutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
      minutes: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)),
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeasonSchema),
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
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerSchema),
})

export const getFormatPlayerGameProjectionStatsByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerGameProjectionSchema)),
})

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerGameProjectionSchema),
})

export const getFormatPlayerGameStatsByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)),
})

export const getFormatPlayerGameStatsByPlayerDatePlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerGameSchema),
})

export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']),
      season: Schema.String,
      playerid: Schema.String,
      numberofgames: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)),
})

export const getFormatPlayerSeasonStatsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)),
})

export const getFormatPlayerSeasonStatsByPlayerSeasonPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonStatsByTeamSeasonTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      team: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)),
})

export const getFormatPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      team: Schema.String,
    }),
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

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']),
      season: Schema.String,
      teamid: Schema.String,
      numberofgames: Schema.String,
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

export const getFormatTournamentSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(TournamentSchema),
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
