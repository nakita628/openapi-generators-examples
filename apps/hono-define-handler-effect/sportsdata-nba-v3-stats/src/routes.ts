import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const QuarterSchema = Schema.Struct({
  AwayScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  QuarterID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Quarter = Schema.Schema.Type<typeof QuarterSchema>

export const SeriesSchema = Schema.Struct({
  AwayTeamWins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GameNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeTeamWins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MaxLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Series = Schema.Schema.Type<typeof SeriesSchema>

export const GameSchema = Schema.Struct({
  AlternateID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Attendance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Channel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CrewChiefID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTimeUTC: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameEndDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalAwayTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalGameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalHomeTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  LastPlay: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  Quarter: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Quarters: Schema.optionalKey(Schema.Array(QuarterSchema)),
  RefereeID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeriesInfo: Schema.optionalKey(SeriesSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeRemainingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeRemainingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UmpireID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UnderPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const PlayerGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DraftKingsPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FanDuelPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDataSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyDraftSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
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
  IsClosed: Schema.optionalKey(Schema.Boolean),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  LineupConfirmed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  LineupStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPositionRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TripleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsageRatePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  YahooPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerGame = Schema.Schema.Type<typeof PlayerGameSchema>

export const TeamGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  LineupConfirmed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  LineupStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Possessions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TripleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsageRatePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TeamGame = Schema.Schema.Type<typeof TeamGameSchema>

export const BoxScoreSchema = Schema.Struct({
  Game: Schema.optionalKey(GameSchema),
  PlayerGames: Schema.optionalKey(Schema.Array(PlayerGameSchema)),
  Quarters: Schema.optionalKey(Schema.Array(QuarterSchema)),
  TeamGames: Schema.optionalKey(Schema.Array(TeamGameSchema)),
})

export type BoxScore = Schema.Schema.Type<typeof BoxScoreSchema>

export const DfsSlateGameSchema = Schema.Struct({
  Game: Schema.optionalKey(GameSchema),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OperatorGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RemovedByOperator: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SlateGameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlateID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DfsSlateGame = Schema.Schema.Type<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = Schema.Struct({
  OperatorPlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorPlayerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorRosterSlots: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
  OperatorSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OperatorSlatePlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerGameProjectionStatID: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RemovedByOperator: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SlateGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SlateID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlatePlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type DfsSlatePlayer = Schema.Schema.Type<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = Schema.Struct({
  DfsSlateGames: Schema.optionalKey(Schema.Array(DfsSlateGameSchema)),
  DfsSlatePlayers: Schema.optionalKey(Schema.Array(DfsSlatePlayerSchema)),
  IsMultiDaySlate: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  NumberOfGames: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Operator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorDay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorGameType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorSlateID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OperatorStartTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RemovedByOperator: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SalaryCap: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SlateID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlateRosterSlots: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
})

export type DfsSlate = Schema.Schema.Type<typeof DfsSlateSchema>

export const NewsSchema = Schema.Struct({
  Author: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Categories: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Content: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NewsID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OriginalSource: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OriginalSourceUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerID2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Source: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamID2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TermsOfUse: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeAgo: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Url: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type News = Schema.Schema.Type<typeof NewsSchema>

export const OpponentSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  LineupConfirmed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  LineupStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Possessions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TripleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsageRatePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type OpponentSeason = Schema.Schema.Type<typeof OpponentSeasonSchema>

export const PlayerSchema = Schema.Struct({
  BirthCity: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthCountry: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthState: Schema.optionalKey(Schema.NullOr(Schema.String)),
  College: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DepthChartOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DepthChartPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Experience: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FanDuelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyAlarmPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyDraftPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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
  NbaDotComPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PhotoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RotoWirePlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RotoworldPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Salary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SportRadarPlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SportsDataID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SportsDirectPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UsaTodayHeadshotNoBackgroundUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotNoBackgroundUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  XmlTeamPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YahooName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const PlayerInfoSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerInfo = Schema.Schema.Type<typeof PlayerInfoSchema>

export const PlayerSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  LineupConfirmed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  LineupStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TripleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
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
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StartYear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Season = Schema.Schema.Type<typeof SeasonSchema>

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

export const StandingSchema = Schema.Struct({
  AwayLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Conference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ConferenceLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Division: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DivisionLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DivisionRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DivisionWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GamesBack: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LastTenLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LastTenWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Percentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointsPerGameAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointsPerGameFor: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Streak: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StreakDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Standing = Schema.Schema.Type<typeof StandingSchema>

export const TeamSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Conference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Division: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LeagueID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NbaDotComTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PrimaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuaternaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SecondaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TertiaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WikipediaLogoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WikipediaWordMarkUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const TeamSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AssistsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlocksPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EffectiveFieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FreeThrowsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  LineupConfirmed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  LineupStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveRebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OffensiveReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentStat: Schema.optionalKey(OpponentSeasonSchema),
  PersonalFouls: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerEfficiencyRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Possessions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Rebounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Steals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StealsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThreePointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ThreePointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalReboundsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TripleDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueShootingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurnOversPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Turnovers: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersMade: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointersPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsageRatePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TeamSeason = Schema.Schema.Type<typeof TeamSeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAllStarsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerInfoSchema)),
})

export const getFormatAllTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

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

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DfsSlateSchema)),
})

export const getFormatFreeAgentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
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

export const getFormatNewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
})

export const getFormatNewsByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
})

export const getFormatNewsByPlayerIDPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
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
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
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
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StadiumSchema)),
})

export const getFormatStandingsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StandingSchema)),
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

export const getFormatTeamStatsAllowedByPositionSeasonHandler = defineHandler({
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
