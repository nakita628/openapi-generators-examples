import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const PenaltySchema = Schema.Struct({
  BenchPenaltyServedByPlayerID: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DrawnByPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DrawnByTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsBenchPenalty: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  PenalizedPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenalizedTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PeriodID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Sequence: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeRemainingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeRemainingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Penalty = Schema.Schema.Type<typeof PenaltySchema>

export const ScoringPlaySchema = Schema.Struct({
  AllowedByTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AssistedByPlayerID1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AssistedByPlayerID2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  EmptyNet: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  HomeTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PeriodID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PowerPlay: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  ScoredByPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoredByTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoringPlayID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Sequence: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ShortHanded: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  TimeRemainingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeRemainingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type ScoringPlay = Schema.Schema.Type<typeof ScoringPlaySchema>

export const PeriodSchema = Schema.Struct({
  AwayScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Penalties: Schema.optionalKey(Schema.Array(PenaltySchema)),
  PeriodID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoringPlays: Schema.optionalKey(Schema.Array(ScoringPlaySchema)),
})

export type Period = Schema.Schema.Type<typeof PeriodSchema>

export const SeriesSchema = Schema.Struct({
  AwayTeamWins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GameNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeTeamWins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MaxLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Series = Schema.Schema.Type<typeof SeriesSchema>

export const GameSchema = Schema.Struct({
  Attendance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Channel: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  IsClosed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  LastPlay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NeutralVenue: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  OverPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Period: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Periods: Schema.optionalKey(Schema.Array(PeriodSchema)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpreadAwayTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  PointSpreadHomeTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeriesInfo: Schema.optionalKey(SeriesSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeRemainingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeRemainingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UnderPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const PlayerGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BenchPenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Blocks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  EmptyNetGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsLost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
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
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Giveaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Goals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingGoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingOvertimeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingShotsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingShutouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingWins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HatTricks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Hits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPositionRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PowerPlayAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PowerPlayGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Shifts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShootoutGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShotsOnGoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Takeaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerGame = Schema.Schema.Type<typeof PlayerGameSchema>

export const PlaySchema = Schema.Struct({
  AwayTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Category: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ClockMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ClockSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FirstAssistedByPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpposingPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PeriodID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PeriodName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PowerPlayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PowerPlayTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SecondAssistedByPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Play = Schema.Schema.Type<typeof PlaySchema>

export const TeamGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BenchPenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Blocks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  EmptyNetGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsLost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Giveaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Goals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingGoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingOvertimeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingShotsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingShutouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingWins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HatTricks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Hits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OvertimeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PowerPlayAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PowerPlayGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Shifts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShootoutGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShotsOnGoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Takeaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TeamGame = Schema.Schema.Type<typeof TeamGameSchema>

export const BoxScoreSchema = Schema.Struct({
  Game: Schema.optionalKey(GameSchema),
  Periods: Schema.optionalKey(Schema.Array(PeriodSchema)),
  PlayerGames: Schema.optionalKey(Schema.Array(PlayerGameSchema)),
  ShootoutPlays: Schema.optionalKey(Schema.Array(PlaySchema)),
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
  Content: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NewsID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Source: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TermsOfUse: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Url: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type News = Schema.Schema.Type<typeof NewsSchema>

export const OpponentSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BenchPenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Blocks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EmptyNetGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsLost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Giveaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Goals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingGoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingOvertimeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingShotsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingShutouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingWins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HatTricks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Hits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OvertimeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PowerPlayAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PowerPlayGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Shifts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShootoutGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShotsOnGoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Takeaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type OpponentSeason = Schema.Schema.Type<typeof OpponentSeasonSchema>

export const PlayerSchema = Schema.Struct({
  BirthCity: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthState: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Catches: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DepthChartOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DepthChartPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FanDuelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyAlarmPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyDraftPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Jersey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PhotoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RotoWirePlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RotoworldPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Shoots: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SportRadarPlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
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

export const PlayerLineSchema = Schema.Struct({
  LineNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  LineType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Shoots: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type PlayerLine = Schema.Schema.Type<typeof PlayerLineSchema>

export const PlayerSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BenchPenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Blocks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EmptyNetGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsLost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Giveaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Goals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingGoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingOvertimeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingShotsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingShutouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingWins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HatTricks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Hits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PowerPlayAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PowerPlayGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Shifts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShootoutGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShotsOnGoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Takeaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Conference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ConferenceLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ConferenceWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Division: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DivisionLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DivisionRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DivisionWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OvertimeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Percentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ShutoutWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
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

export const TeamLineSchema = Schema.Struct({
  EvenStrengthLines: Schema.optionalKey(Schema.Array(PlayerLineSchema)),
  FullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PowerPlayLines: Schema.optionalKey(Schema.Array(PlayerLineSchema)),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TeamLine = Schema.Schema.Type<typeof TeamLineSchema>

export const TeamSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BenchPenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Blocks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EmptyNetGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsLost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FaceoffsWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Giveaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Goals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingGoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingOvertimeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoaltendingShotsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingShutouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoaltendingWins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HatTricks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Hits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentStat: Schema.optionalKey(OpponentSeasonSchema),
  OvertimeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlusMinus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PowerPlayAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PowerPlayGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Seconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Shifts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShootoutGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShortHandedGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShotsOnGoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Takeaways: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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

export const getFormatLinesBySeasonSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamLineSchema)),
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
