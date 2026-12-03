import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PeriodSchema = z.object({
  AwayScore: z.int().nullable().exactOptional(),
  GameID: z.int().exactOptional(),
  HomeScore: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Number: z.int().exactOptional(),
  PeriodID: z.int().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type Period = z.infer<typeof PeriodSchema>

export const StadiumSchema = z.object({
  Active: z.boolean().exactOptional(),
  Address: z.string().nullable().exactOptional(),
  Capacity: z.int().nullable().exactOptional(),
  City: z.string().nullable().exactOptional(),
  Country: z.string().nullable().exactOptional(),
  GeoLat: z.number().nullable().exactOptional(),
  GeoLong: z.number().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  StadiumID: z.int().exactOptional(),
  State: z.string().nullable().exactOptional(),
  Zip: z.string().nullable().exactOptional(),
})

export type Stadium = z.infer<typeof StadiumSchema>

export const GameSchema = z.object({
  Attendance: z.int().nullable().exactOptional(),
  AwayPointSpreadPayout: z.int().nullable().exactOptional(),
  AwayRotationNumber: z.int().nullable().exactOptional(),
  AwayTeam: z.string().nullable().exactOptional(),
  AwayTeamID: z.int().nullable().exactOptional(),
  AwayTeamMoneyLine: z.int().nullable().exactOptional(),
  AwayTeamPreviousGameID: z.int().nullable().exactOptional(),
  AwayTeamPreviousGlobalGameID: z.int().nullable().exactOptional(),
  AwayTeamScore: z.int().nullable().exactOptional(),
  AwayTeamSeed: z.int().nullable().exactOptional(),
  BottomTeamPreviousGameId: z.int().nullable().exactOptional(),
  Bracket: z.string().nullable().exactOptional(),
  Channel: z.string().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  DateTimeUTC: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  GameEndDateTime: z.string().nullable().exactOptional(),
  GameID: z.int().exactOptional(),
  GlobalAwayTeamID: z.int().nullable().exactOptional(),
  GlobalGameID: z.int().exactOptional(),
  GlobalHomeTeamID: z.int().nullable().exactOptional(),
  HomePointSpreadPayout: z.int().nullable().exactOptional(),
  HomeRotationNumber: z.int().nullable().exactOptional(),
  HomeTeam: z.string().nullable().exactOptional(),
  HomeTeamID: z.int().nullable().exactOptional(),
  HomeTeamMoneyLine: z.int().nullable().exactOptional(),
  HomeTeamPreviousGameID: z.int().nullable().exactOptional(),
  HomeTeamPreviousGlobalGameID: z.int().nullable().exactOptional(),
  HomeTeamScore: z.int().nullable().exactOptional(),
  HomeTeamSeed: z.int().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  NeutralVenue: z.boolean().nullable().exactOptional(),
  OverPayout: z.int().nullable().exactOptional(),
  OverUnder: z.number().nullable().exactOptional(),
  Period: z.string().nullable().exactOptional(),
  Periods: z.array(PeriodSchema).exactOptional(),
  PointSpread: z.number().nullable().exactOptional(),
  Round: z.int().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  Stadium: StadiumSchema.exactOptional(),
  Status: z.string().nullable().exactOptional(),
  TimeRemainingMinutes: z.int().nullable().exactOptional(),
  TimeRemainingSeconds: z.int().nullable().exactOptional(),
  TopTeamPreviousGameId: z.int().nullable().exactOptional(),
  TournamentDisplayOrder: z.int().nullable().exactOptional(),
  TournamentDisplayOrderForHomeTeam: z.string().nullable().exactOptional(),
  TournamentID: z.int().nullable().exactOptional(),
  UnderPayout: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
})

export type Game = z.infer<typeof GameSchema>

export const PlayerGameSchema = z.object({
  Assists: z.int().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.int().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DefensiveRebounds: z.int().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  DraftKingsPosition: z.string().nullable().exactOptional(),
  DraftKingsSalary: z.int().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FanDuelPosition: z.string().nullable().exactOptional(),
  FanDuelSalary: z.int().nullable().exactOptional(),
  FantasyDataSalary: z.int().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.int().nullable().exactOptional(),
  FieldGoalsMade: z.int().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.int().nullable().exactOptional(),
  FreeThrowsMade: z.int().nullable().exactOptional(),
  FreeThrowsPercentage: z.number().nullable().exactOptional(),
  GameID: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalGameID: z.int().nullable().exactOptional(),
  GlobalOpponentID: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  HomeOrAway: z.string().nullable().exactOptional(),
  InjuryBodyPart: z.string().nullable().exactOptional(),
  InjuryNotes: z.string().nullable().exactOptional(),
  InjuryStartDate: z.string().nullable().exactOptional(),
  InjuryStatus: z.string().nullable().exactOptional(),
  IsGameOver: z.boolean().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.int().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentID: z.int().nullable().exactOptional(),
  OpponentPositionRank: z.int().nullable().exactOptional(),
  OpponentRank: z.int().nullable().exactOptional(),
  PersonalFouls: z.int().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  Points: z.int().nullable().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  Rebounds: z.int().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.int().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.int().nullable().exactOptional(),
  ThreePointersMade: z.int().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.int().nullable().exactOptional(),
  TwoPointersAttempted: z.int().nullable().exactOptional(),
  TwoPointersMade: z.int().nullable().exactOptional(),
  TwoPointersPercentage: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsageRatePercentage: z.number().nullable().exactOptional(),
  YahooPosition: z.string().nullable().exactOptional(),
  YahooSalary: z.int().nullable().exactOptional(),
})

export type PlayerGame = z.infer<typeof PlayerGameSchema>

export const TeamGameSchema = z.object({
  Assists: z.int().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.int().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  ConferenceLosses: z.int().nullable().exactOptional(),
  ConferenceWins: z.int().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DefensiveRebounds: z.int().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.int().nullable().exactOptional(),
  FieldGoalsMade: z.int().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.int().nullable().exactOptional(),
  FreeThrowsMade: z.int().nullable().exactOptional(),
  FreeThrowsPercentage: z.number().nullable().exactOptional(),
  GameID: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalGameID: z.int().nullable().exactOptional(),
  GlobalOpponentID: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  HomeOrAway: z.string().nullable().exactOptional(),
  IsGameOver: z.boolean().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.int().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentID: z.int().nullable().exactOptional(),
  PersonalFouls: z.int().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  Points: z.int().nullable().exactOptional(),
  Possessions: z.number().nullable().exactOptional(),
  Rebounds: z.int().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.int().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.int().nullable().exactOptional(),
  ThreePointersMade: z.int().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.int().nullable().exactOptional(),
  TwoPointersAttempted: z.int().nullable().exactOptional(),
  TwoPointersMade: z.int().nullable().exactOptional(),
  TwoPointersPercentage: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsageRatePercentage: z.number().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type TeamGame = z.infer<typeof TeamGameSchema>

export const BoxScoreSchema = z.object({
  Game: GameSchema.exactOptional(),
  Periods: z.array(PeriodSchema).exactOptional(),
  PlayerGames: z.array(PlayerGameSchema).exactOptional(),
  TeamGames: z.array(TeamGameSchema).exactOptional(),
})

export type BoxScore = z.infer<typeof BoxScoreSchema>

export const TeamSchema = z.object({
  Active: z.boolean().exactOptional(),
  ApRank: z.int().nullable().exactOptional(),
  Conference: z.string().nullable().exactOptional(),
  ConferenceID: z.int().nullable().exactOptional(),
  ConferenceLosses: z.int().nullable().exactOptional(),
  ConferenceWins: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  School: z.string().nullable().exactOptional(),
  ShortDisplayName: z.string().nullable().exactOptional(),
  Stadium: StadiumSchema.exactOptional(),
  TeamID: z.int().exactOptional(),
  TeamLogoUrl: z.string().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type Team = z.infer<typeof TeamSchema>

export const ConferenceSchema = z.object({
  ConferenceID: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Teams: z.array(TeamSchema).exactOptional(),
})

export type Conference = z.infer<typeof ConferenceSchema>

export const PlayerSchema = z.object({
  BirthCity: z.string().nullable().exactOptional(),
  BirthState: z.string().nullable().exactOptional(),
  Class: z.string().nullable().exactOptional(),
  FantasyAlarmPlayerID: z.int().nullable().exactOptional(),
  FirstName: z.string().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  Height: z.int().nullable().exactOptional(),
  HighSchool: z.string().nullable().exactOptional(),
  InjuryBodyPart: z.string().nullable().exactOptional(),
  InjuryNotes: z.string().nullable().exactOptional(),
  InjuryStartDate: z.string().nullable().exactOptional(),
  InjuryStatus: z.string().nullable().exactOptional(),
  Jersey: z.int().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  RotoWirePlayerID: z.int().nullable().exactOptional(),
  RotoworldPlayerID: z.int().nullable().exactOptional(),
  SportRadarPlayerID: z.string().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  Weight: z.int().nullable().exactOptional(),
})

export type Player = z.infer<typeof PlayerSchema>

export const PlayerGameProjectionSchema = z.object({
  Assists: z.int().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.int().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DefensiveRebounds: z.int().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  DraftKingsPosition: z.string().nullable().exactOptional(),
  DraftKingsSalary: z.int().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FanDuelPosition: z.string().nullable().exactOptional(),
  FanDuelSalary: z.int().nullable().exactOptional(),
  FantasyDataSalary: z.int().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.int().nullable().exactOptional(),
  FieldGoalsMade: z.int().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.int().nullable().exactOptional(),
  FreeThrowsMade: z.int().nullable().exactOptional(),
  FreeThrowsPercentage: z.number().nullable().exactOptional(),
  GameID: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalGameID: z.int().nullable().exactOptional(),
  GlobalOpponentID: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  HomeOrAway: z.string().nullable().exactOptional(),
  InjuryBodyPart: z.string().nullable().exactOptional(),
  InjuryNotes: z.string().nullable().exactOptional(),
  InjuryStartDate: z.string().nullable().exactOptional(),
  InjuryStatus: z.string().nullable().exactOptional(),
  IsGameOver: z.boolean().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.int().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentID: z.int().nullable().exactOptional(),
  OpponentPositionRank: z.int().nullable().exactOptional(),
  OpponentRank: z.int().nullable().exactOptional(),
  PersonalFouls: z.int().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  Points: z.int().nullable().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  Rebounds: z.int().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.int().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.int().nullable().exactOptional(),
  ThreePointersMade: z.int().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.int().nullable().exactOptional(),
  TwoPointersAttempted: z.int().nullable().exactOptional(),
  TwoPointersMade: z.int().nullable().exactOptional(),
  TwoPointersPercentage: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsageRatePercentage: z.number().nullable().exactOptional(),
  YahooPosition: z.string().nullable().exactOptional(),
  YahooSalary: z.int().nullable().exactOptional(),
})

export type PlayerGameProjection = z.infer<typeof PlayerGameProjectionSchema>

export const PlayerSeasonSchema = z.object({
  Assists: z.int().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.int().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  DefensiveRebounds: z.int().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.int().nullable().exactOptional(),
  FieldGoalsMade: z.int().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.int().nullable().exactOptional(),
  FreeThrowsMade: z.int().nullable().exactOptional(),
  FreeThrowsPercentage: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.int().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  PersonalFouls: z.int().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  Points: z.int().nullable().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  Rebounds: z.int().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.int().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.int().nullable().exactOptional(),
  ThreePointersMade: z.int().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.int().nullable().exactOptional(),
  TwoPointersAttempted: z.int().nullable().exactOptional(),
  TwoPointersMade: z.int().nullable().exactOptional(),
  TwoPointersPercentage: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsageRatePercentage: z.number().nullable().exactOptional(),
})

export type PlayerSeason = z.infer<typeof PlayerSeasonSchema>

export const SeasonSchema = z.object({
  ApiSeason: z.string().nullable().exactOptional(),
  Description: z.string().nullable().exactOptional(),
  EndYear: z.int().exactOptional(),
  PostSeasonStartDate: z.string().nullable().exactOptional(),
  RegularSeasonStartDate: z.string().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  StartYear: z.int().exactOptional(),
})

export type Season = z.infer<typeof SeasonSchema>

export const TeamSeasonSchema = z.object({
  Assists: z.int().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.int().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  ConferenceLosses: z.int().nullable().exactOptional(),
  ConferenceWins: z.int().nullable().exactOptional(),
  DefensiveRebounds: z.int().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.int().nullable().exactOptional(),
  FieldGoalsMade: z.int().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.int().nullable().exactOptional(),
  FreeThrowsMade: z.int().nullable().exactOptional(),
  FreeThrowsPercentage: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.int().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  PersonalFouls: z.int().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  Points: z.int().nullable().exactOptional(),
  Possessions: z.number().nullable().exactOptional(),
  Rebounds: z.int().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.int().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.int().nullable().exactOptional(),
  ThreePointersMade: z.int().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.int().nullable().exactOptional(),
  TwoPointersAttempted: z.int().nullable().exactOptional(),
  TwoPointersMade: z.int().nullable().exactOptional(),
  TwoPointersPercentage: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsageRatePercentage: z.number().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type TeamSeason = z.infer<typeof TeamSeasonSchema>

export const TournamentSchema = z.object({
  Games: z.array(GameSchema).exactOptional(),
  LeftBottomBracketConference: z.string().nullable().exactOptional(),
  LeftTopBracketConference: z.string().nullable().exactOptional(),
  Location: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  RightBottomBracketConference: z.string().nullable().exactOptional(),
  RightTopBracketConference: z.string().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  TournamentID: z.int().exactOptional(),
})

export type Tournament = z.infer<typeof TournamentSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAreAnyGamesInProgressHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.boolean(),
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), gameid: z.string() }),
  response: BoxScoreSchema,
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(BoxScoreSchema),
})

export const getFormatBoxScoresDeltaDateMinutesHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    date: z.string(),
    minutes: z.string(),
  }),
  response: z.array(BoxScoreSchema),
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: SeasonSchema,
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatInjuredPlayersHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(PlayerSchema),
})

export const getFormatLeagueHierarchyHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(ConferenceSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
  response: PlayerSchema,
})

export const getFormatPlayerGameProjectionStatsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(PlayerGameProjectionSchema),
})

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    date: z.string(),
    playerid: z.string(),
  }),
  response: PlayerGameProjectionSchema,
})

export const getFormatPlayerGameStatsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(PlayerGameSchema),
})

export const getFormatPlayerGameStatsByPlayerDatePlayeridHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    date: z.string(),
    playerid: z.string(),
  }),
  response: PlayerGameSchema,
})

export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']),
    season: z.string(),
    playerid: z.string(),
    numberofgames: z.string(),
  }),
  response: z.array(PlayerGameSchema),
})

export const getFormatPlayerSeasonStatsSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonStatsByPlayerSeasonPlayeridHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    season: z.string(),
    playerid: z.string(),
  }),
  response: PlayerSeasonSchema,
})

export const getFormatPlayerSeasonStatsByTeamSeasonTeamHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
    season: z.string(),
    team: z.string(),
  }),
  response: z.array(PlayerSeasonSchema),
})

export const getFormatPlayersHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(PlayerSchema),
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), team: z.string() }),
  response: z.array(PlayerSchema),
})

export const getFormatStadiumsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(StadiumSchema),
})

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(TeamGameSchema),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']),
    season: z.string(),
    teamid: z.string(),
    numberofgames: z.string(),
  }),
  response: z.array(TeamGameSchema),
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(TeamSeasonSchema),
})

export const getFormatTournamentSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: TournamentSchema,
})

export const getFormatTeamsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(TeamSchema),
})
