import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const PlayoffAggregateScoreSchema = Schema.Struct({
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamA_AggregateScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamA_Id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamB_AggregateScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamB_Id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WinningTeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PlayoffAggregateScore = Schema.Schema.Type<typeof PlayoffAggregateScoreSchema>

export const GameSchema = Schema.Struct({
  Attendance: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamCountryCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamFormation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamPointSpreadPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamScoreExtraTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamScorePenalty: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamScorePeriod1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamScorePeriod2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Clock: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ClockDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ClockExtra: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DrawMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalAwayTeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalHomeTeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Group: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamCountryCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamFormation: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamPointSpreadPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamScoreExtraTime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamScorePenalty: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamScorePeriod1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamScorePeriod2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsClosed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  OverPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Period: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayoffAggregateScore: Schema.optionalKey(PlayoffAggregateScoreSchema),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RoundId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UnderPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpdatedUtc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  VenueId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  VenueType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Week: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Winner: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const PlayerSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  CornersWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Crosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefenderCleanSheets: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsMondogoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fouled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fouls: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalkeeperCleanSheets: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperGoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperSingleGoalAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperWins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Goals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Interceptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LastManTackle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Offsides: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OwnGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Passes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassesCompleted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltiesConceded: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltiesWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickMisses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RedCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RoundId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Shots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShotsOnGoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Tackles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TacklesWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Touches: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpdatedUtc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YellowCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  YellowRedCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type PlayerSeason = Schema.Schema.Type<typeof PlayerSeasonSchema>

export const StandingSchema = Schema.Struct({
  Draws: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalsDifferential: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalsScored: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Group: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Losses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Order: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RoundId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StandingId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Standing = Schema.Schema.Type<typeof StandingSchema>

export const TeamSeasonSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  CornersWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Crosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DefenderCleanSheets: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsMondogoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fouled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fouls: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalkeeperCleanSheets: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperGoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperSingleGoalAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperWins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Goals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Interceptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LastManTackle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Offsides: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OwnGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Passes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassesCompleted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltiesConceded: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltiesWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickMisses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Possession: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RedCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RoundId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Shots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShotsOnGoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StatId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Tackles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TacklesWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Touches: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpdatedUtc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YellowCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  YellowRedCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type TeamSeason = Schema.Schema.Type<typeof TeamSeasonSchema>

export const RoundSchema = Schema.Struct({
  CurrentRound: Schema.optionalKey(Schema.Boolean),
  CurrentWeek: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  EndDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Games: Schema.optionalKey(Schema.Array(GameSchema)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerSeasons: Schema.optionalKey(Schema.Array(PlayerSeasonSchema)),
  RoundId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Standings: Schema.optionalKey(Schema.Array(StandingSchema)),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamSeasons: Schema.optionalKey(Schema.Array(TeamSeasonSchema)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Round = Schema.Schema.Type<typeof RoundSchema>

export const SeasonSchema = Schema.Struct({
  CompetitionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CompetitionName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentSeason: Schema.optionalKey(Schema.Boolean),
  EndDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Rounds: Schema.optionalKey(Schema.Array(RoundSchema)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const CompetitionSchema = Schema.Struct({
  AreaId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AreaName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CompetitionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Format: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Seasons: Schema.optionalKey(Schema.Array(SeasonSchema)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Competition = Schema.Schema.Type<typeof CompetitionSchema>

export const AreaSchema = Schema.Struct({
  AreaId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Competitions: Schema.optionalKey(Schema.Array(CompetitionSchema)),
  CountryCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Area = Schema.Schema.Type<typeof AreaSchema>

export const BookingSchema = Schema.Struct({
  BookingId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GameMinute: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameMinuteExtra: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Booking = Schema.Schema.Type<typeof BookingSchema>

export const RefereeSchema = Schema.Struct({
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nationality: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RefereeId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Referee = Schema.Schema.Type<typeof RefereeSchema>

export const CoachSchema = Schema.Struct({
  CoachId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nationality: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Coach = Schema.Schema.Type<typeof CoachSchema>

export const GoalSchema = Schema.Struct({
  AssistedByPlayerId1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AssistedByPlayerId2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AssistedByPlayerName1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AssistedByPlayerName2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GameMinute: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameMinuteExtra: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Goal = Schema.Schema.Type<typeof GoalSchema>

export const LineupSchema = Schema.Struct({
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GameMinute: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameMinuteExtra: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LineupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PitchPositionHorizontal: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PitchPositionVertical: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ReplacedPlayerId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ReplacedPlayerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Lineup = Schema.Schema.Type<typeof LineupSchema>

export const PenaltyShootoutSchema = Schema.Struct({
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PenaltyShootoutId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type PenaltyShootout = Schema.Schema.Type<typeof PenaltyShootoutSchema>

export const PlayerGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Captain: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  CornersWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Crosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DefenderCleanSheets: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DraftKingsPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FanDuelPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsMondogoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fouled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fouls: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalkeeperCleanSheets: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperGoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperSingleGoalAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperWins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Goals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Interceptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  Jersey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LastManTackle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MondogoalPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  MondogoalSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Offsides: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OwnGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Passes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassesCompleted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltiesConceded: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltiesWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickMisses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RedCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RoundId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Shots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShotsOnGoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Started: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Suspension: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SuspensionReason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Tackles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TacklesWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Touches: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpdatedUtc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YellowCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  YellowRedCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type PlayerGame = Schema.Schema.Type<typeof PlayerGameSchema>

export const TeamGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedShots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  CornersWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Crosses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DefenderCleanSheets: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsMondogoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fouled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Fouls: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalkeeperCleanSheets: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperGoalsAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperSingleGoalAgainst: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoalkeeperWins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Goals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Interceptions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsGameOver: Schema.optionalKey(Schema.Boolean),
  LastManTackle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Minutes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Offsides: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OwnGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Passes: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassesCompleted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltiesConceded: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltiesWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickGoals: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickMisses: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PenaltyKickSaves: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Possession: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RedCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RoundId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Score: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Shots: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ShotsOnGoal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StatId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Tackles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TacklesWon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Touches: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpdatedUtc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YellowCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  YellowRedCards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type TeamGame = Schema.Schema.Type<typeof TeamGameSchema>

export const BoxScoreSchema = Schema.Struct({
  AdditionalAssistantReferee1: Schema.optionalKey(RefereeSchema),
  AdditionalAssistantReferee2: Schema.optionalKey(RefereeSchema),
  AssistantReferee1: Schema.optionalKey(RefereeSchema),
  AssistantReferee2: Schema.optionalKey(RefereeSchema),
  AwayTeamCoach: Schema.optionalKey(CoachSchema),
  Bookings: Schema.optionalKey(Schema.Array(BookingSchema)),
  FourthReferee: Schema.optionalKey(RefereeSchema),
  Game: Schema.optionalKey(GameSchema),
  Goals: Schema.optionalKey(Schema.Array(GoalSchema)),
  HomeTeamCoach: Schema.optionalKey(CoachSchema),
  Lineups: Schema.optionalKey(Schema.Array(LineupSchema)),
  MainReferee: Schema.optionalKey(RefereeSchema),
  PenaltyShootouts: Schema.optionalKey(Schema.Array(PenaltyShootoutSchema)),
  PlayerGames: Schema.optionalKey(Schema.Array(PlayerGameSchema)),
  TeamGames: Schema.optionalKey(Schema.Array(TeamGameSchema)),
  VideoAssistantReferee: Schema.optionalKey(RefereeSchema),
})

export type BoxScore = Schema.Schema.Type<typeof BoxScoreSchema>

export const PlayerSchema = Schema.Struct({
  BirthCity: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthCountry: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CommonName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Foot: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Jersey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nationality: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PhotoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RotoWirePlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotNoBackgroundUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotNoBackgroundUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const TeamDetailSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  Address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AreaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AreaName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ClubColor1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ClubColor2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ClubColor3: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Founded: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname3: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Players: Schema.optionalKey(Schema.Array(PlayerSchema)),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  VenueId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  VenueName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WikipediaLogoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WikipediaWordMarkUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type TeamDetail = Schema.Schema.Type<typeof TeamDetailSchema>

export const CompetitionDetailSchema = Schema.Struct({
  AreaId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AreaName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CompetitionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CurrentSeason: Schema.optionalKey(SeasonSchema),
  Format: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Games: Schema.optionalKey(Schema.Array(GameSchema)),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Seasons: Schema.optionalKey(Schema.Array(SeasonSchema)),
  Teams: Schema.optionalKey(Schema.Array(TeamDetailSchema)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type CompetitionDetail = Schema.Schema.Type<typeof CompetitionDetailSchema>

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
  CompetitionId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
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

export const MembershipSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  EndDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Jersey: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  MembershipId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamArea: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Membership = Schema.Schema.Type<typeof MembershipSchema>

export const TeamSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  Address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AreaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AreaName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ClubColor1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ClubColor2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ClubColor3: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Fax: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Founded: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname3: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Phone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  VenueId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  VenueName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WikipediaLogoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WikipediaWordMarkUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const SeasonTeamSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SeasonId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonTeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(TeamSchema),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SeasonTeam = Schema.Schema.Type<typeof SeasonTeamSchema>

export const VenueSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Capacity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Open: Schema.optionalKey(Schema.Boolean),
  Opened: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Surface: Schema.optionalKey(Schema.NullOr(Schema.String)),
  VenueId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Venue = Schema.Schema.Type<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatActiveMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatAreasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AreaSchema)),
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      gameid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(BoxScoreSchema),
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)),
})

export const getFormatBoxScoresByCompetitionCompetitionDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      competition: Schema.String,
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)),
})

export const getFormatBoxScoresDeltaDateMinutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
      minutes: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)),
})

export const getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      competition: Schema.String,
      date: Schema.String,
      minutes: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)),
})

export const getFormatCompetitionDetailsCompetitionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      competition: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(CompetitionDetailSchema),
})

export const getFormatCompetitionHierarchyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AreaSchema)),
})

export const getFormatCompetitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CompetitionSchema)),
})

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.Literals(['json', 'xml']), date: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DfsSlateSchema)),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatHistoricalMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatHistoricalMembershipsByCompetitionCompetitionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      competition: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatHistoricalMembershipsByTeamTeamidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      teamid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatMembershipsByCompetitionCompetitionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      competition: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatMembershipsByTeamTeamidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      teamid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerSchema),
})

export const getFormatPlayerGameStatsByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)),
})

export const getFormatPlayerGameStatsByPlayerDatePlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerGameSchema)),
})

export const getFormatPlayerSeasonStatsRoundidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      roundid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)),
})

export const getFormatPlayerSeasonStatsByPlayerRoundidPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      roundid: Schema.String,
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)),
})

export const getFormatPlayerSeasonStatsByTeamRoundidTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      roundid: Schema.String,
      team: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSeasonSchema)),
})

export const getFormatPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatPlayersByTeamTeamidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      teamid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatRecentlyChangedMembershipsDaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      days: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatScheduleRoundidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      roundid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatSeasonTeamsSeasonidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      seasonid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SeasonTeamSchema)),
})

export const getFormatStandingsRoundidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      roundid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StandingSchema)),
})

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)),
})

export const getFormatTeamSeasonStatsRoundidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      roundid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSeasonSchema)),
})

export const getFormatTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getFormatUpcomingDfsSlatesByCompetitionCompetitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.Literals(['json', 'xml']), competitionId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DfsSlateSchema)),
})

export const getFormatUpcomingScheduleByPlayerPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatVenuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VenueSchema)),
})
