import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const QuarterSchema = z.object({
  AwayScore: z.int().nullable().exactOptional(),
  GameID: z.int().exactOptional(),
  HomeScore: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Number: z.int().exactOptional(),
  QuarterID: z.int().exactOptional(),
})

export type Quarter = z.infer<typeof QuarterSchema>

export const SeriesSchema = z.object({
  AwayTeamWins: z.int().exactOptional(),
  GameNumber: z.int().exactOptional(),
  HomeTeamWins: z.int().exactOptional(),
  MaxLength: z.int().exactOptional(),
})

export type Series = z.infer<typeof SeriesSchema>

export const GameSchema = z.object({
  AlternateID: z.int().nullable().exactOptional(),
  Attendance: z.int().nullable().exactOptional(),
  AwayRotationNumber: z.int().nullable().exactOptional(),
  AwayTeam: z.string().nullable().exactOptional(),
  AwayTeamID: z.int().exactOptional(),
  AwayTeamMoneyLine: z.int().nullable().exactOptional(),
  AwayTeamScore: z.int().nullable().exactOptional(),
  Channel: z.string().nullable().exactOptional(),
  CrewChiefID: z.int().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  DateTimeUTC: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  GameEndDateTime: z.string().nullable().exactOptional(),
  GameID: z.int().exactOptional(),
  GlobalAwayTeamID: z.int().exactOptional(),
  GlobalGameID: z.int().exactOptional(),
  GlobalHomeTeamID: z.int().exactOptional(),
  HomeRotationNumber: z.int().nullable().exactOptional(),
  HomeTeam: z.string().nullable().exactOptional(),
  HomeTeamID: z.int().exactOptional(),
  HomeTeamMoneyLine: z.int().nullable().exactOptional(),
  HomeTeamScore: z.int().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  LastPlay: z.string().nullable().exactOptional(),
  NeutralVenue: z.boolean().nullable().exactOptional(),
  OverPayout: z.int().nullable().exactOptional(),
  OverUnder: z.number().nullable().exactOptional(),
  PointSpread: z.number().nullable().exactOptional(),
  PointSpreadAwayTeamMoneyLine: z.int().nullable().exactOptional(),
  PointSpreadHomeTeamMoneyLine: z.int().nullable().exactOptional(),
  Quarter: z.string().nullable().exactOptional(),
  Quarters: z.array(QuarterSchema).exactOptional(),
  RefereeID: z.int().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  SeriesInfo: SeriesSchema.exactOptional(),
  StadiumID: z.int().nullable().exactOptional(),
  Status: z.string().nullable().exactOptional(),
  TimeRemainingMinutes: z.int().nullable().exactOptional(),
  TimeRemainingSeconds: z.int().nullable().exactOptional(),
  UmpireID: z.int().nullable().exactOptional(),
  UnderPayout: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
})

export type Game = z.infer<typeof GameSchema>

export const PlayerGameSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.number().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DefensiveRebounds: z.number().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  DoubleDoubles: z.number().nullable().exactOptional(),
  DraftKingsPosition: z.string().nullable().exactOptional(),
  DraftKingsSalary: z.int().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FanDuelPosition: z.string().nullable().exactOptional(),
  FanDuelSalary: z.int().nullable().exactOptional(),
  FantasyDataSalary: z.int().nullable().exactOptional(),
  FantasyDraftPosition: z.string().nullable().exactOptional(),
  FantasyDraftSalary: z.int().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.number().nullable().exactOptional(),
  FieldGoalsMade: z.number().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.number().nullable().exactOptional(),
  FreeThrowsMade: z.number().nullable().exactOptional(),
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
  IsClosed: z.boolean().exactOptional(),
  IsGameOver: z.boolean().exactOptional(),
  LineupConfirmed: z.boolean().nullable().exactOptional(),
  LineupStatus: z.string().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.number().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentID: z.int().nullable().exactOptional(),
  OpponentPositionRank: z.int().nullable().exactOptional(),
  OpponentRank: z.int().nullable().exactOptional(),
  PersonalFouls: z.number().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  PlusMinus: z.number().nullable().exactOptional(),
  Points: z.number().nullable().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  Rebounds: z.number().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  Seconds: z.int().nullable().exactOptional(),
  Started: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.number().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.number().nullable().exactOptional(),
  ThreePointersMade: z.number().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TripleDoubles: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.number().nullable().exactOptional(),
  TwoPointersAttempted: z.number().nullable().exactOptional(),
  TwoPointersMade: z.number().nullable().exactOptional(),
  TwoPointersPercentage: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsageRatePercentage: z.number().nullable().exactOptional(),
  YahooPosition: z.string().nullable().exactOptional(),
  YahooSalary: z.int().nullable().exactOptional(),
})

export type PlayerGame = z.infer<typeof PlayerGameSchema>

export const TeamGameSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.number().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DefensiveRebounds: z.number().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  DoubleDoubles: z.number().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.number().nullable().exactOptional(),
  FieldGoalsMade: z.number().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.number().nullable().exactOptional(),
  FreeThrowsMade: z.number().nullable().exactOptional(),
  FreeThrowsPercentage: z.number().nullable().exactOptional(),
  GameID: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalGameID: z.int().nullable().exactOptional(),
  GlobalOpponentID: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  HomeOrAway: z.string().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  IsGameOver: z.boolean().exactOptional(),
  LineupConfirmed: z.boolean().nullable().exactOptional(),
  LineupStatus: z.string().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.number().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentID: z.int().nullable().exactOptional(),
  PersonalFouls: z.number().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  PlusMinus: z.number().nullable().exactOptional(),
  Points: z.number().nullable().exactOptional(),
  Possessions: z.number().nullable().exactOptional(),
  Rebounds: z.number().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  Seconds: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.number().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.number().nullable().exactOptional(),
  ThreePointersMade: z.number().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TripleDoubles: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.number().nullable().exactOptional(),
  TwoPointersAttempted: z.number().nullable().exactOptional(),
  TwoPointersMade: z.number().nullable().exactOptional(),
  TwoPointersPercentage: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsageRatePercentage: z.number().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type TeamGame = z.infer<typeof TeamGameSchema>

export const BoxScoreSchema = z.object({
  Game: GameSchema.exactOptional(),
  PlayerGames: z.array(PlayerGameSchema).exactOptional(),
  Quarters: z.array(QuarterSchema).exactOptional(),
  TeamGames: z.array(TeamGameSchema).exactOptional(),
})

export type BoxScore = z.infer<typeof BoxScoreSchema>

export const DfsSlateGameSchema = z.object({
  Game: GameSchema.exactOptional(),
  GameID: z.int().nullable().exactOptional(),
  OperatorGameID: z.int().nullable().exactOptional(),
  RemovedByOperator: z.boolean().nullable().exactOptional(),
  SlateGameID: z.int().exactOptional(),
  SlateID: z.int().exactOptional(),
})

export type DfsSlateGame = z.infer<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = z.object({
  OperatorPlayerID: z.string().nullable().exactOptional(),
  OperatorPlayerName: z.string().nullable().exactOptional(),
  OperatorPosition: z.string().nullable().exactOptional(),
  OperatorRosterSlots: z.array(z.string().nullable()).exactOptional(),
  OperatorSalary: z.int().nullable().exactOptional(),
  OperatorSlatePlayerID: z.string().nullable().exactOptional(),
  PlayerGameProjectionStatID: z.int().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  RemovedByOperator: z.boolean().nullable().exactOptional(),
  SlateGameID: z.int().nullable().exactOptional(),
  SlateID: z.int().exactOptional(),
  SlatePlayerID: z.int().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
})

export type DfsSlatePlayer = z.infer<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = z.object({
  DfsSlateGames: z.array(DfsSlateGameSchema).exactOptional(),
  DfsSlatePlayers: z.array(DfsSlatePlayerSchema).exactOptional(),
  IsMultiDaySlate: z.boolean().nullable().exactOptional(),
  NumberOfGames: z.int().nullable().exactOptional(),
  Operator: z.string().nullable().exactOptional(),
  OperatorDay: z.string().nullable().exactOptional(),
  OperatorGameType: z.string().nullable().exactOptional(),
  OperatorName: z.string().nullable().exactOptional(),
  OperatorSlateID: z.int().nullable().exactOptional(),
  OperatorStartTime: z.string().nullable().exactOptional(),
  RemovedByOperator: z.boolean().nullable().exactOptional(),
  SalaryCap: z.int().nullable().exactOptional(),
  SlateID: z.int().exactOptional(),
  SlateRosterSlots: z.array(z.string().nullable()).exactOptional(),
})

export type DfsSlate = z.infer<typeof DfsSlateSchema>

export const NewsSchema = z.object({
  Author: z.string().nullable().exactOptional(),
  Categories: z.string().nullable().exactOptional(),
  Content: z.string().nullable().exactOptional(),
  NewsID: z.int().exactOptional(),
  OriginalSource: z.string().nullable().exactOptional(),
  OriginalSourceUrl: z.string().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  PlayerID2: z.int().nullable().exactOptional(),
  Source: z.string().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  Team2: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  TeamID2: z.int().nullable().exactOptional(),
  TermsOfUse: z.string().nullable().exactOptional(),
  TimeAgo: z.string().nullable().exactOptional(),
  Title: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Url: z.string().nullable().exactOptional(),
})

export type News = z.infer<typeof NewsSchema>

export const OpponentSeasonSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.number().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  DefensiveRebounds: z.number().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  DoubleDoubles: z.number().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.number().nullable().exactOptional(),
  FieldGoalsMade: z.number().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.number().nullable().exactOptional(),
  FreeThrowsMade: z.number().nullable().exactOptional(),
  FreeThrowsPercentage: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  LineupConfirmed: z.boolean().nullable().exactOptional(),
  LineupStatus: z.string().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.number().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  OpponentPosition: z.string().nullable().exactOptional(),
  PersonalFouls: z.number().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  PlusMinus: z.number().nullable().exactOptional(),
  Points: z.number().nullable().exactOptional(),
  Possessions: z.number().nullable().exactOptional(),
  Rebounds: z.number().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  Seconds: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.number().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.number().nullable().exactOptional(),
  ThreePointersMade: z.number().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TripleDoubles: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.number().nullable().exactOptional(),
  TwoPointersAttempted: z.number().nullable().exactOptional(),
  TwoPointersMade: z.number().nullable().exactOptional(),
  TwoPointersPercentage: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsageRatePercentage: z.number().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type OpponentSeason = z.infer<typeof OpponentSeasonSchema>

export const PlayerSchema = z.object({
  BirthCity: z.string().nullable().exactOptional(),
  BirthCountry: z.string().nullable().exactOptional(),
  BirthDate: z.string().nullable().exactOptional(),
  BirthState: z.string().nullable().exactOptional(),
  College: z.string().nullable().exactOptional(),
  DepthChartOrder: z.int().nullable().exactOptional(),
  DepthChartPosition: z.string().nullable().exactOptional(),
  DraftKingsName: z.string().nullable().exactOptional(),
  DraftKingsPlayerID: z.int().nullable().exactOptional(),
  Experience: z.int().nullable().exactOptional(),
  FanDuelName: z.string().nullable().exactOptional(),
  FanDuelPlayerID: z.int().nullable().exactOptional(),
  FantasyAlarmPlayerID: z.int().nullable().exactOptional(),
  FantasyDraftName: z.string().nullable().exactOptional(),
  FantasyDraftPlayerID: z.int().nullable().exactOptional(),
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
  NbaDotComPlayerID: z.int().nullable().exactOptional(),
  PhotoUrl: z.string().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  PositionCategory: z.string().nullable().exactOptional(),
  RotoWirePlayerID: z.int().nullable().exactOptional(),
  RotoworldPlayerID: z.int().nullable().exactOptional(),
  Salary: z.int().nullable().exactOptional(),
  SportRadarPlayerID: z.string().nullable().exactOptional(),
  SportsDataID: z.string().nullable().exactOptional(),
  SportsDirectPlayerID: z.int().nullable().exactOptional(),
  StatsPlayerID: z.int().nullable().exactOptional(),
  Status: z.string().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  UsaTodayHeadshotNoBackgroundUpdated: z.string().nullable().exactOptional(),
  UsaTodayHeadshotNoBackgroundUrl: z.string().nullable().exactOptional(),
  UsaTodayHeadshotUpdated: z.string().nullable().exactOptional(),
  UsaTodayHeadshotUrl: z.string().nullable().exactOptional(),
  UsaTodayPlayerID: z.int().nullable().exactOptional(),
  Weight: z.int().nullable().exactOptional(),
  XmlTeamPlayerID: z.int().nullable().exactOptional(),
  YahooName: z.string().nullable().exactOptional(),
  YahooPlayerID: z.int().nullable().exactOptional(),
})

export type Player = z.infer<typeof PlayerSchema>

export const PlayerInfoSchema = z.object({
  Name: z.string().nullable().exactOptional(),
  PlayerID: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
})

export type PlayerInfo = z.infer<typeof PlayerInfoSchema>

export const PlayerSeasonSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.number().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  DefensiveRebounds: z.number().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  DoubleDoubles: z.number().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.number().nullable().exactOptional(),
  FieldGoalsMade: z.number().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.number().nullable().exactOptional(),
  FreeThrowsMade: z.number().nullable().exactOptional(),
  FreeThrowsPercentage: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  LineupConfirmed: z.boolean().nullable().exactOptional(),
  LineupStatus: z.string().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.number().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  PersonalFouls: z.number().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  PlusMinus: z.number().nullable().exactOptional(),
  Points: z.number().nullable().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  Rebounds: z.number().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  Seconds: z.int().nullable().exactOptional(),
  Started: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.number().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.number().nullable().exactOptional(),
  ThreePointersMade: z.number().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TripleDoubles: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.number().nullable().exactOptional(),
  TwoPointersAttempted: z.number().nullable().exactOptional(),
  TwoPointersMade: z.number().nullable().exactOptional(),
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
  SeasonType: z.string().nullable().exactOptional(),
  StartYear: z.int().exactOptional(),
})

export type Season = z.infer<typeof SeasonSchema>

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

export const StandingSchema = z.object({
  AwayLosses: z.int().nullable().exactOptional(),
  AwayWins: z.int().nullable().exactOptional(),
  City: z.string().nullable().exactOptional(),
  Conference: z.string().nullable().exactOptional(),
  ConferenceLosses: z.int().nullable().exactOptional(),
  ConferenceRank: z.int().nullable().exactOptional(),
  ConferenceWins: z.int().nullable().exactOptional(),
  Division: z.string().nullable().exactOptional(),
  DivisionLosses: z.int().nullable().exactOptional(),
  DivisionRank: z.int().nullable().exactOptional(),
  DivisionWins: z.int().nullable().exactOptional(),
  GamesBack: z.number().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  HomeLosses: z.int().nullable().exactOptional(),
  HomeWins: z.int().nullable().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  LastTenLosses: z.int().nullable().exactOptional(),
  LastTenWins: z.int().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Percentage: z.number().nullable().exactOptional(),
  PointsPerGameAgainst: z.number().nullable().exactOptional(),
  PointsPerGameFor: z.number().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  Streak: z.int().nullable().exactOptional(),
  StreakDescription: z.string().nullable().exactOptional(),
  TeamID: z.int().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type Standing = z.infer<typeof StandingSchema>

export const TeamSchema = z.object({
  Active: z.boolean().exactOptional(),
  City: z.string().nullable().exactOptional(),
  Conference: z.string().nullable().exactOptional(),
  Division: z.string().nullable().exactOptional(),
  GlobalTeamID: z.int().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  LeagueID: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  NbaDotComTeamID: z.int().nullable().exactOptional(),
  PrimaryColor: z.string().nullable().exactOptional(),
  QuaternaryColor: z.string().nullable().exactOptional(),
  SecondaryColor: z.string().nullable().exactOptional(),
  StadiumID: z.int().nullable().exactOptional(),
  TeamID: z.int().exactOptional(),
  TertiaryColor: z.string().nullable().exactOptional(),
  WikipediaLogoUrl: z.string().nullable().exactOptional(),
  WikipediaWordMarkUrl: z.string().nullable().exactOptional(),
})

export type Team = z.infer<typeof TeamSchema>

export const TeamSeasonSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  AssistsPercentage: z.number().nullable().exactOptional(),
  BlockedShots: z.number().nullable().exactOptional(),
  BlocksPercentage: z.number().nullable().exactOptional(),
  DefensiveRebounds: z.number().nullable().exactOptional(),
  DefensiveReboundsPercentage: z.number().nullable().exactOptional(),
  DoubleDoubles: z.number().nullable().exactOptional(),
  EffectiveFieldGoalsPercentage: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsFantasyDraft: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  FieldGoalsAttempted: z.number().nullable().exactOptional(),
  FieldGoalsMade: z.number().nullable().exactOptional(),
  FieldGoalsPercentage: z.number().nullable().exactOptional(),
  FreeThrowsAttempted: z.number().nullable().exactOptional(),
  FreeThrowsMade: z.number().nullable().exactOptional(),
  FreeThrowsPercentage: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  LineupConfirmed: z.boolean().nullable().exactOptional(),
  LineupStatus: z.string().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Minutes: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  OffensiveRebounds: z.number().nullable().exactOptional(),
  OffensiveReboundsPercentage: z.number().nullable().exactOptional(),
  OpponentPosition: z.string().nullable().exactOptional(),
  OpponentStat: OpponentSeasonSchema.exactOptional(),
  PersonalFouls: z.number().nullable().exactOptional(),
  PlayerEfficiencyRating: z.number().nullable().exactOptional(),
  PlusMinus: z.number().nullable().exactOptional(),
  Points: z.number().nullable().exactOptional(),
  Possessions: z.number().nullable().exactOptional(),
  Rebounds: z.number().nullable().exactOptional(),
  Season: z.int().nullable().exactOptional(),
  SeasonType: z.int().nullable().exactOptional(),
  Seconds: z.int().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Steals: z.number().nullable().exactOptional(),
  StealsPercentage: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
  ThreePointersAttempted: z.number().nullable().exactOptional(),
  ThreePointersMade: z.number().nullable().exactOptional(),
  ThreePointersPercentage: z.number().nullable().exactOptional(),
  TotalReboundsPercentage: z.number().nullable().exactOptional(),
  TripleDoubles: z.number().nullable().exactOptional(),
  TrueShootingAttempts: z.number().nullable().exactOptional(),
  TrueShootingPercentage: z.number().nullable().exactOptional(),
  TurnOversPercentage: z.number().nullable().exactOptional(),
  Turnovers: z.number().nullable().exactOptional(),
  TwoPointersAttempted: z.number().nullable().exactOptional(),
  TwoPointersMade: z.number().nullable().exactOptional(),
  TwoPointersPercentage: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsageRatePercentage: z.number().nullable().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type TeamSeason = z.infer<typeof TeamSeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAllStarsSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(PlayerInfoSchema),
})

export const getFormatAllTeamsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(TeamSchema),
})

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

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(DfsSlateSchema),
})

export const getFormatFreeAgentsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(PlayerSchema),
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatNewsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(NewsSchema),
})

export const getFormatNewsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(NewsSchema),
})

export const getFormatNewsByPlayerIDPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
  response: z.array(NewsSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), playerid: z.string() }),
  response: PlayerSchema,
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
    format: z.enum(['XML', 'JSON']).default('XML'),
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
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(StadiumSchema),
})

export const getFormatStandingsSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(StandingSchema),
})

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), date: z.string() }),
  response: z.array(TeamGameSchema),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: z.object({
    format: z.enum(['XML', 'JSON']).default('XML'),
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

export const getFormatTeamStatsAllowedByPositionSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML'), season: z.string() }),
  response: z.array(TeamSeasonSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: z.object({ format: z.enum(['XML', 'JSON']).default('XML') }),
  response: z.array(TeamSchema),
})
