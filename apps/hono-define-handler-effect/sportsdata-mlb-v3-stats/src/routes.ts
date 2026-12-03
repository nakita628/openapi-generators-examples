import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const InningSchema = Schema.Struct({
  AwayTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InningID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  InningNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Inning = Schema.Schema.Type<typeof InningSchema>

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
  AwayTeamErrors: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamProbablePitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamStartingPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamStartingPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Balls: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Channel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentHitter: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentHitterID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CurrentHittingTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CurrentPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CurrentPitchingTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTimeUTC: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DueUpHitterID1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DueUpHitterID2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DueUpHitterID3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ForecastTempHigh: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastTempLow: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindChill: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindDirection: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameEndDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalAwayTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalGameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalHomeTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamErrors: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamProbablePitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamRuns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamStartingPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamStartingPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Inning: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InningDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InningHalf: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Innings: Schema.optionalKey(Schema.Array(InningSchema)),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  LastPlay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LosingPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LosingPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  NeutralVenue: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Outs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpreadAwayTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  PointSpreadHomeTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  RescheduledFromGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RescheduledGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RunnerOnFirst: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  RunnerOnSecond: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  RunnerOnThird: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SavingPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SavingPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeriesInfo: Schema.optionalKey(SeriesSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Strikes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UnderPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WinningPitcher: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WinningPitcherID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const PlayerGameSchema = Schema.Struct({
  AtBats: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingAverageOnBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BattingOrderConfirmed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  CaughtStealing: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DoublePlays: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Doubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DraftKingsPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  EarnedRunAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Errors: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FanDuelPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDataSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyDraftSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsBatting: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsPitching: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldingIndependentPitching: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FlyOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GrandSlams: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GroundIntoDoublePlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GroundOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HitByPitch: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Hits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InningsPitchedDecimal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedFull: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IntentionalWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  IsolatedPower: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LeftOnBase: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LineOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OnBasePlusSlugging: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPositionRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Outs: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesSeen: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesThrown: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesThrownStrikes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBattingAverageAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBattingAverageOnBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBlownSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingCatchersInterference: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingCompleteGames: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingDoublePlays: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingEarnedRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingFlyOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGrandSlams: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGroundIntoDoublePlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGroundOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHitByPitch: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHolds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHomeRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingInningStarted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitchingIntentionalWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingLineOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingNoHitters: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingOnBasePlusSlugging: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPerfectGames: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPlateAppearances: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPopOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingQualityStarts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingReachedOnError: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSacrificeFlies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSacrifices: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingShutOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSingles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSluggingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingStrikeouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingStrikeoutsPerNineInnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingTotalBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingTriples: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWalksPerNineInnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWeightedOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlateAppearances: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PopOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ReachedOnError: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Runs: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RunsBattedIn: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SacrificeFlies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Sacrifices: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Saves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Singles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SluggingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StolenBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Strikeouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SubstituteBattingOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SubstituteBattingOrderSequence: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TotalBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalOutsPitched: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Triples: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Walks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WalksHitsPerInningsPitched: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WeightedOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  YahooPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerGame = Schema.Schema.Type<typeof PlayerGameSchema>

export const TeamGameSchema = Schema.Struct({
  AtBats: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingAverageOnBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingOrderConfirmed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  CaughtStealing: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DoublePlays: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Doubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EarnedRunAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Errors: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsBatting: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsPitching: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldingIndependentPitching: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FlyOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GrandSlams: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GroundIntoDoublePlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GroundOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HitByPitch: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Hits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedDecimal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedFull: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IntentionalWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  IsolatedPower: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LeftOnBase: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LineOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OnBasePlusSlugging: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Outs: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesSeen: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesThrown: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesThrownStrikes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBattingAverageAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBattingAverageOnBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBlownSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingCatchersInterference: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingCompleteGames: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingDoublePlays: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingEarnedRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingFlyOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGrandSlams: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGroundIntoDoublePlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGroundOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHitByPitch: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHolds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHomeRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingInningStarted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitchingIntentionalWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingLineOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingNoHitters: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingOnBasePlusSlugging: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPerfectGames: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPlateAppearances: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPopOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingQualityStarts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingReachedOnError: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSacrificeFlies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSacrifices: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingShutOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSingles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSluggingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingStrikeouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingStrikeoutsPerNineInnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingTotalBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingTriples: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWalksPerNineInnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWeightedOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlateAppearances: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PopOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReachedOnError: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Runs: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RunsBattedIn: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SacrificeFlies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Sacrifices: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Saves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Singles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SluggingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StolenBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Strikeouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SubstituteBattingOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SubstituteBattingOrderSequence: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TotalBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalOutsPitched: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Triples: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Walks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WalksHitsPerInningsPitched: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WeightedOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type TeamGame = Schema.Schema.Type<typeof TeamGameSchema>

export const BoxScoreSchema = Schema.Struct({
  Game: Schema.optionalKey(GameSchema),
  Innings: Schema.optionalKey(Schema.Array(InningSchema)),
  PlayerGames: Schema.optionalKey(Schema.Array(PlayerGameSchema)),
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

export const PlayerSchema = Schema.Struct({
  BatHand: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthCity: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthCountry: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthState: Schema.optionalKey(Schema.NullOr(Schema.String)),
  College: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Experience: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  MLBAMID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PhotoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ProDebut: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
  ThrowHand: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpcomingGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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

export const PlayerSeasonSchema = Schema.Struct({
  AtBats: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AuctionValue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AverageDraftPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingAverageOnBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BattingOrderConfirmed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  CaughtStealing: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoublePlays: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Doubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EarnedRunAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Errors: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsBatting: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsPitching: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldingIndependentPitching: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FlyOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GrandSlams: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GroundIntoDoublePlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GroundOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HitByPitch: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Hits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedDecimal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedFull: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IntentionalWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsolatedPower: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LeftOnBase: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LineOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OnBasePlusSlugging: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Outs: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesSeen: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesThrown: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesThrownStrikes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBattingAverageAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBattingAverageOnBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBlownSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingCatchersInterference: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingCompleteGames: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingDoublePlays: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingEarnedRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingFlyOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGrandSlams: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGroundIntoDoublePlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGroundOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHitByPitch: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHolds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHomeRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingInningStarted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitchingIntentionalWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingLineOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingNoHitters: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingOnBasePlusSlugging: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPerfectGames: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPlateAppearances: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPopOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingQualityStarts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingReachedOnError: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSacrificeFlies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSacrifices: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingShutOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSingles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSluggingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingStrikeouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingStrikeoutsPerNineInnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingTotalBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingTriples: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWalksPerNineInnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWeightedOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlateAppearances: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PopOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ReachedOnError: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Runs: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RunsBattedIn: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SacrificeFlies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Sacrifices: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Saves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Singles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SluggingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StolenBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Strikeouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SubstituteBattingOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SubstituteBattingOrderSequence: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TotalBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalOutsPitched: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Triples: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Walks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WalksHitsPerInningsPitched: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WeightedOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type PlayerSeason = Schema.Schema.Type<typeof PlayerSeasonSchema>

export const SeasonSchema = Schema.Struct({
  ApiSeason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PostSeasonStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RegularSeasonStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const StadiumSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  Altitude: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Capacity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CenterField: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomePlateDirection: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LeftCenterField: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LeftField: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  MidLeftCenterField: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  MidLeftField: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  MidRightCenterField: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  MidRightField: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RightCenterField: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RightField: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StadiumID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  State: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Surface: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Stadium = Schema.Schema.Type<typeof StadiumSchema>

export const StandingSchema = Schema.Struct({
  AwayLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DayLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DayWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Division: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DivisionLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DivisionRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DivisionWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GamesBehind: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LastTenGamesLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LastTenGamesWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  League: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LeagueRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NightLosses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  NightWins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Percentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RunsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RunsScored: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Streak: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  WildCardGamesBehind: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WildCardRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Standing = Schema.Schema.Type<typeof StandingSchema>

export const TeamSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Division: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  League: Schema.optionalKey(Schema.NullOr(Schema.String)),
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

export const TeamSeasonSchema = Schema.Struct({
  AtBats: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingAverageOnBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BattingOrderConfirmed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  CaughtStealing: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoublePlays: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Doubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  EarnedRunAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Errors: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsBatting: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsPitching: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldingIndependentPitching: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FlyOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GrandSlams: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GroundIntoDoublePlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GroundOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HitByPitch: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Hits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedDecimal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedFull: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InningsPitchedOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IntentionalWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsolatedPower: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LeftOnBase: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LineOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OnBasePlusSlugging: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Outs: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesSeen: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesThrown: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchesThrownStrikes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBattingAverageAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBattingAverageOnBallsInPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingBlownSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingCatchersInterference: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingCompleteGames: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingDoublePlays: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingDoubles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingEarnedRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingFlyOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGrandSlams: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGroundIntoDoublePlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingGroundOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHitByPitch: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHolds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingHomeRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingInningStarted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitchingIntentionalWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingLineOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingNoHitters: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingOnBasePlusSlugging: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPerfectGames: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPlateAppearances: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingPopOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingQualityStarts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingReachedOnError: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingRuns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSacrificeFlies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSacrifices: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingShutOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSingles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingSluggingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingStrikeouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingStrikeoutsPerNineInnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingTotalBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingTriples: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWalks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWalksPerNineInnings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PitchingWeightedOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlateAppearances: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PopOuts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReachedOnError: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Runs: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RunsBattedIn: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SacrificeFlies: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Sacrifices: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Saves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SeasonType: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Singles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SluggingPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StolenBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Strikeouts: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SubstituteBattingOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SubstituteBattingOrderSequence: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TotalBases: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalOutsPitched: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Triples: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Walks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WalksHitsPerInningsPitched: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WeightedOnBasePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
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

export const getFormatHitterVsPitcherHitteridPitcheridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      hitterid: Schema.String,
      pitcherid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)),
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
      format: Schema.Literals(['JSON', 'XML']),
      season: Schema.String,
      playerid: Schema.String,
      numberofgames: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)),
})

export const getFormatPlayerSeasonAwayStatsSeasonHandler = defineHandler({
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

export const getFormatPlayerSeasonHomeStatsSeasonHandler = defineHandler({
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

export const getFormatPlayerSeasonSplitStatsSeasonSplitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      split: Schema.Literals(['L', 'R', 'S']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('L')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)),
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

export const getFormatPlayerSeasonStatsSplitByTeamSeasonHandler = defineHandler({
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
      format: Schema.Literals(['JSON', 'XML']),
      season: Schema.String,
      teamid: Schema.String,
      numberofgames: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)),
})

export const getFormatTeamHittersVsPitcherGameidTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      gameid: Schema.String,
      team: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)),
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
