import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PlayoffAggregateScoreSchema = z.object({
  Created: z.string().nullable().exactOptional(),
  TeamA_AggregateScore: z.int().exactOptional(),
  TeamA_Id: z.int().exactOptional(),
  TeamB_AggregateScore: z.int().exactOptional(),
  TeamB_Id: z.int().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  WinningTeamId: z.int().exactOptional(),
})

export type PlayoffAggregateScore = z.infer<typeof PlayoffAggregateScoreSchema>

export const GameSchema = z.object({
  Attendance: z.int().nullable().exactOptional(),
  AwayTeamCountryCode: z.string().nullable().exactOptional(),
  AwayTeamFormation: z.string().nullable().exactOptional(),
  AwayTeamId: z.int().nullable().exactOptional(),
  AwayTeamKey: z.string().nullable().exactOptional(),
  AwayTeamMoneyLine: z.int().nullable().exactOptional(),
  AwayTeamName: z.string().nullable().exactOptional(),
  AwayTeamPointSpreadPayout: z.int().nullable().exactOptional(),
  AwayTeamScore: z.int().nullable().exactOptional(),
  AwayTeamScoreExtraTime: z.int().nullable().exactOptional(),
  AwayTeamScorePenalty: z.int().nullable().exactOptional(),
  AwayTeamScorePeriod1: z.int().nullable().exactOptional(),
  AwayTeamScorePeriod2: z.int().nullable().exactOptional(),
  Clock: z.int().nullable().exactOptional(),
  ClockDisplay: z.string().nullable().exactOptional(),
  ClockExtra: z.int().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DrawMoneyLine: z.int().nullable().exactOptional(),
  GameId: z.int().exactOptional(),
  GlobalAwayTeamId: z.int().nullable().exactOptional(),
  GlobalGameId: z.int().exactOptional(),
  GlobalHomeTeamId: z.int().nullable().exactOptional(),
  Group: z.string().nullable().exactOptional(),
  HomeTeamCountryCode: z.string().nullable().exactOptional(),
  HomeTeamFormation: z.string().nullable().exactOptional(),
  HomeTeamId: z.int().nullable().exactOptional(),
  HomeTeamKey: z.string().nullable().exactOptional(),
  HomeTeamMoneyLine: z.int().nullable().exactOptional(),
  HomeTeamName: z.string().nullable().exactOptional(),
  HomeTeamPointSpreadPayout: z.int().nullable().exactOptional(),
  HomeTeamScore: z.int().nullable().exactOptional(),
  HomeTeamScoreExtraTime: z.int().nullable().exactOptional(),
  HomeTeamScorePenalty: z.int().nullable().exactOptional(),
  HomeTeamScorePeriod1: z.int().nullable().exactOptional(),
  HomeTeamScorePeriod2: z.int().nullable().exactOptional(),
  IsClosed: z.boolean().nullable().exactOptional(),
  OverPayout: z.int().nullable().exactOptional(),
  OverUnder: z.number().nullable().exactOptional(),
  Period: z.string().nullable().exactOptional(),
  PlayoffAggregateScore: PlayoffAggregateScoreSchema.exactOptional(),
  PointSpread: z.number().nullable().exactOptional(),
  RoundId: z.int().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  Status: z.string().nullable().exactOptional(),
  UnderPayout: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UpdatedUtc: z.string().nullable().exactOptional(),
  VenueId: z.int().nullable().exactOptional(),
  VenueType: z.string().nullable().exactOptional(),
  Week: z.int().nullable().exactOptional(),
  Winner: z.string().nullable().exactOptional(),
})

export type Game = z.infer<typeof GameSchema>

export const PlayerSeasonSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  BlockedShots: z.number().nullable().exactOptional(),
  CornersWon: z.number().nullable().exactOptional(),
  Crosses: z.number().nullable().exactOptional(),
  DefenderCleanSheets: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsMondogoal: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  Fouled: z.number().nullable().exactOptional(),
  Fouls: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalTeamId: z.int().nullable().exactOptional(),
  GoalkeeperCleanSheets: z.number().nullable().exactOptional(),
  GoalkeeperGoalsAgainst: z.number().nullable().exactOptional(),
  GoalkeeperSaves: z.number().nullable().exactOptional(),
  GoalkeeperSingleGoalAgainst: z.number().nullable().exactOptional(),
  GoalkeeperWins: z.number().nullable().exactOptional(),
  Goals: z.number().nullable().exactOptional(),
  Interceptions: z.number().nullable().exactOptional(),
  LastManTackle: z.number().nullable().exactOptional(),
  Minutes: z.number().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Offsides: z.number().nullable().exactOptional(),
  OpponentScore: z.number().nullable().exactOptional(),
  OwnGoals: z.number().nullable().exactOptional(),
  Passes: z.number().nullable().exactOptional(),
  PassesCompleted: z.number().nullable().exactOptional(),
  PenaltiesConceded: z.number().nullable().exactOptional(),
  PenaltiesWon: z.number().nullable().exactOptional(),
  PenaltyKickGoals: z.number().nullable().exactOptional(),
  PenaltyKickMisses: z.number().nullable().exactOptional(),
  PenaltyKickSaves: z.number().nullable().exactOptional(),
  PlayerId: z.int().nullable().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  PositionCategory: z.string().nullable().exactOptional(),
  RedCards: z.number().nullable().exactOptional(),
  RoundId: z.int().nullable().exactOptional(),
  Score: z.number().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
  Shots: z.number().nullable().exactOptional(),
  ShotsOnGoal: z.number().nullable().exactOptional(),
  Started: z.int().nullable().exactOptional(),
  StatId: z.int().exactOptional(),
  Tackles: z.number().nullable().exactOptional(),
  TacklesWon: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamId: z.int().nullable().exactOptional(),
  Touches: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UpdatedUtc: z.string().nullable().exactOptional(),
  YellowCards: z.number().nullable().exactOptional(),
  YellowRedCards: z.number().nullable().exactOptional(),
})

export type PlayerSeason = z.infer<typeof PlayerSeasonSchema>

export const StandingSchema = z.object({
  Draws: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalTeamID: z.int().nullable().exactOptional(),
  GoalsAgainst: z.int().nullable().exactOptional(),
  GoalsDifferential: z.int().nullable().exactOptional(),
  GoalsScored: z.int().nullable().exactOptional(),
  Group: z.string().nullable().exactOptional(),
  Losses: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Order: z.int().nullable().exactOptional(),
  Points: z.int().nullable().exactOptional(),
  RoundId: z.int().exactOptional(),
  Scope: z.string().nullable().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
  StandingId: z.int().exactOptional(),
  TeamId: z.int().exactOptional(),
  Wins: z.int().nullable().exactOptional(),
})

export type Standing = z.infer<typeof StandingSchema>

export const TeamSeasonSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  BlockedShots: z.number().nullable().exactOptional(),
  CornersWon: z.number().nullable().exactOptional(),
  Crosses: z.number().nullable().exactOptional(),
  DefenderCleanSheets: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsMondogoal: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  Fouled: z.number().nullable().exactOptional(),
  Fouls: z.number().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalTeamId: z.int().nullable().exactOptional(),
  GoalkeeperCleanSheets: z.number().nullable().exactOptional(),
  GoalkeeperGoalsAgainst: z.number().nullable().exactOptional(),
  GoalkeeperSaves: z.number().nullable().exactOptional(),
  GoalkeeperSingleGoalAgainst: z.number().nullable().exactOptional(),
  GoalkeeperWins: z.number().nullable().exactOptional(),
  Goals: z.number().nullable().exactOptional(),
  Interceptions: z.number().nullable().exactOptional(),
  LastManTackle: z.number().nullable().exactOptional(),
  Minutes: z.number().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Offsides: z.number().nullable().exactOptional(),
  OpponentScore: z.number().nullable().exactOptional(),
  OwnGoals: z.number().nullable().exactOptional(),
  Passes: z.number().nullable().exactOptional(),
  PassesCompleted: z.number().nullable().exactOptional(),
  PenaltiesConceded: z.number().nullable().exactOptional(),
  PenaltiesWon: z.number().nullable().exactOptional(),
  PenaltyKickGoals: z.number().nullable().exactOptional(),
  PenaltyKickMisses: z.number().nullable().exactOptional(),
  PenaltyKickSaves: z.number().nullable().exactOptional(),
  Possession: z.number().nullable().exactOptional(),
  RedCards: z.number().nullable().exactOptional(),
  RoundId: z.int().nullable().exactOptional(),
  Score: z.number().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  Shots: z.number().nullable().exactOptional(),
  ShotsOnGoal: z.number().nullable().exactOptional(),
  StatId: z.int().exactOptional(),
  Tackles: z.number().nullable().exactOptional(),
  TacklesWon: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamId: z.int().nullable().exactOptional(),
  Touches: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UpdatedUtc: z.string().nullable().exactOptional(),
  YellowCards: z.number().nullable().exactOptional(),
  YellowRedCards: z.number().nullable().exactOptional(),
})

export type TeamSeason = z.infer<typeof TeamSeasonSchema>

export const RoundSchema = z.object({
  CurrentRound: z.boolean().exactOptional(),
  CurrentWeek: z.int().nullable().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
  Games: z.array(GameSchema).exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PlayerSeasons: z.array(PlayerSeasonSchema).exactOptional(),
  RoundId: z.int().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonId: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  Standings: z.array(StandingSchema).exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
  TeamSeasons: z.array(TeamSeasonSchema).exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type Round = z.infer<typeof RoundSchema>

export const SeasonSchema = z.object({
  CompetitionId: z.int().exactOptional(),
  CompetitionName: z.string().nullable().exactOptional(),
  CurrentSeason: z.boolean().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Rounds: z.array(RoundSchema).exactOptional(),
  Season: z.int().exactOptional(),
  SeasonId: z.int().exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
})

export type Season = z.infer<typeof SeasonSchema>

export const CompetitionSchema = z.object({
  AreaId: z.int().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  CompetitionId: z.int().exactOptional(),
  Format: z.string().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Seasons: z.array(SeasonSchema).exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type Competition = z.infer<typeof CompetitionSchema>

export const AreaSchema = z.object({
  AreaId: z.int().exactOptional(),
  Competitions: z.array(CompetitionSchema).exactOptional(),
  CountryCode: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
})

export type Area = z.infer<typeof AreaSchema>

export const BookingSchema = z.object({
  BookingId: z.int().exactOptional(),
  GameId: z.int().exactOptional(),
  GameMinute: z.int().nullable().exactOptional(),
  GameMinuteExtra: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PlayerId: z.int().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type Booking = z.infer<typeof BookingSchema>

export const RefereeSchema = z.object({
  FirstName: z.string().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  Nationality: z.string().nullable().exactOptional(),
  RefereeId: z.int().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
})

export type Referee = z.infer<typeof RefereeSchema>

export const CoachSchema = z.object({
  CoachId: z.int().exactOptional(),
  FirstName: z.string().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  Nationality: z.string().nullable().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
})

export type Coach = z.infer<typeof CoachSchema>

export const GoalSchema = z.object({
  AssistedByPlayerId1: z.int().nullable().exactOptional(),
  AssistedByPlayerId2: z.int().nullable().exactOptional(),
  AssistedByPlayerName1: z.string().nullable().exactOptional(),
  AssistedByPlayerName2: z.string().nullable().exactOptional(),
  GameId: z.int().exactOptional(),
  GameMinute: z.int().nullable().exactOptional(),
  GameMinuteExtra: z.int().nullable().exactOptional(),
  GoalId: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PlayerId: z.int().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type Goal = z.infer<typeof GoalSchema>

export const LineupSchema = z.object({
  GameId: z.int().exactOptional(),
  GameMinute: z.int().nullable().exactOptional(),
  GameMinuteExtra: z.int().nullable().exactOptional(),
  LineupId: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PitchPositionHorizontal: z.int().nullable().exactOptional(),
  PitchPositionVertical: z.int().nullable().exactOptional(),
  PlayerId: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  ReplacedPlayerId: z.int().nullable().exactOptional(),
  ReplacedPlayerName: z.string().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type Lineup = z.infer<typeof LineupSchema>

export const PenaltyShootoutSchema = z.object({
  GameId: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Order: z.int().exactOptional(),
  PenaltyShootoutId: z.int().exactOptional(),
  PlayerId: z.int().nullable().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type PenaltyShootout = z.infer<typeof PenaltyShootoutSchema>

export const PlayerGameSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  BlockedShots: z.number().nullable().exactOptional(),
  Captain: z.boolean().nullable().exactOptional(),
  CornersWon: z.number().nullable().exactOptional(),
  Crosses: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DefenderCleanSheets: z.number().nullable().exactOptional(),
  DraftKingsPosition: z.string().nullable().exactOptional(),
  DraftKingsSalary: z.int().nullable().exactOptional(),
  FanDuelPosition: z.string().nullable().exactOptional(),
  FanDuelSalary: z.int().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsMondogoal: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  Fouled: z.number().nullable().exactOptional(),
  Fouls: z.number().nullable().exactOptional(),
  GameId: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalGameId: z.int().nullable().exactOptional(),
  GlobalOpponentId: z.int().nullable().exactOptional(),
  GlobalTeamId: z.int().nullable().exactOptional(),
  GoalkeeperCleanSheets: z.number().nullable().exactOptional(),
  GoalkeeperGoalsAgainst: z.number().nullable().exactOptional(),
  GoalkeeperSaves: z.number().nullable().exactOptional(),
  GoalkeeperSingleGoalAgainst: z.number().nullable().exactOptional(),
  GoalkeeperWins: z.number().nullable().exactOptional(),
  Goals: z.number().nullable().exactOptional(),
  HomeOrAway: z.string().nullable().exactOptional(),
  InjuryBodyPart: z.string().nullable().exactOptional(),
  InjuryNotes: z.string().nullable().exactOptional(),
  InjuryStartDate: z.string().nullable().exactOptional(),
  InjuryStatus: z.string().nullable().exactOptional(),
  Interceptions: z.number().nullable().exactOptional(),
  IsGameOver: z.boolean().exactOptional(),
  Jersey: z.int().nullable().exactOptional(),
  LastManTackle: z.number().nullable().exactOptional(),
  Minutes: z.number().nullable().exactOptional(),
  MondogoalPosition: z.string().nullable().exactOptional(),
  MondogoalSalary: z.int().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Offsides: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentId: z.int().nullable().exactOptional(),
  OpponentScore: z.number().nullable().exactOptional(),
  OwnGoals: z.number().nullable().exactOptional(),
  Passes: z.number().nullable().exactOptional(),
  PassesCompleted: z.number().nullable().exactOptional(),
  PenaltiesConceded: z.number().nullable().exactOptional(),
  PenaltiesWon: z.number().nullable().exactOptional(),
  PenaltyKickGoals: z.number().nullable().exactOptional(),
  PenaltyKickMisses: z.number().nullable().exactOptional(),
  PenaltyKickSaves: z.number().nullable().exactOptional(),
  PlayerId: z.int().nullable().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  PositionCategory: z.string().nullable().exactOptional(),
  RedCards: z.number().nullable().exactOptional(),
  RoundId: z.int().nullable().exactOptional(),
  Score: z.number().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
  Shots: z.number().nullable().exactOptional(),
  ShotsOnGoal: z.number().nullable().exactOptional(),
  Started: z.int().nullable().exactOptional(),
  StatId: z.int().exactOptional(),
  Suspension: z.boolean().nullable().exactOptional(),
  SuspensionReason: z.string().nullable().exactOptional(),
  Tackles: z.number().nullable().exactOptional(),
  TacklesWon: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamId: z.int().nullable().exactOptional(),
  Touches: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UpdatedUtc: z.string().nullable().exactOptional(),
  YahooPosition: z.string().nullable().exactOptional(),
  YahooSalary: z.int().nullable().exactOptional(),
  YellowCards: z.number().nullable().exactOptional(),
  YellowRedCards: z.number().nullable().exactOptional(),
})

export type PlayerGame = z.infer<typeof PlayerGameSchema>

export const TeamGameSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  BlockedShots: z.number().nullable().exactOptional(),
  CornersWon: z.number().nullable().exactOptional(),
  Crosses: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DefenderCleanSheets: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FantasyPointsFanDuel: z.number().nullable().exactOptional(),
  FantasyPointsMondogoal: z.number().nullable().exactOptional(),
  FantasyPointsYahoo: z.number().nullable().exactOptional(),
  Fouled: z.number().nullable().exactOptional(),
  Fouls: z.number().nullable().exactOptional(),
  GameId: z.int().nullable().exactOptional(),
  Games: z.int().nullable().exactOptional(),
  GlobalGameId: z.int().nullable().exactOptional(),
  GlobalOpponentId: z.int().nullable().exactOptional(),
  GlobalTeamId: z.int().nullable().exactOptional(),
  GoalkeeperCleanSheets: z.number().nullable().exactOptional(),
  GoalkeeperGoalsAgainst: z.number().nullable().exactOptional(),
  GoalkeeperSaves: z.number().nullable().exactOptional(),
  GoalkeeperSingleGoalAgainst: z.number().nullable().exactOptional(),
  GoalkeeperWins: z.number().nullable().exactOptional(),
  Goals: z.number().nullable().exactOptional(),
  HomeOrAway: z.string().nullable().exactOptional(),
  Interceptions: z.number().nullable().exactOptional(),
  IsGameOver: z.boolean().exactOptional(),
  LastManTackle: z.number().nullable().exactOptional(),
  Minutes: z.number().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Offsides: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentId: z.int().nullable().exactOptional(),
  OpponentScore: z.number().nullable().exactOptional(),
  OwnGoals: z.number().nullable().exactOptional(),
  Passes: z.number().nullable().exactOptional(),
  PassesCompleted: z.number().nullable().exactOptional(),
  PenaltiesConceded: z.number().nullable().exactOptional(),
  PenaltiesWon: z.number().nullable().exactOptional(),
  PenaltyKickGoals: z.number().nullable().exactOptional(),
  PenaltyKickMisses: z.number().nullable().exactOptional(),
  PenaltyKickSaves: z.number().nullable().exactOptional(),
  Possession: z.number().nullable().exactOptional(),
  RedCards: z.number().nullable().exactOptional(),
  RoundId: z.int().nullable().exactOptional(),
  Score: z.number().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  Shots: z.number().nullable().exactOptional(),
  ShotsOnGoal: z.number().nullable().exactOptional(),
  StatId: z.int().exactOptional(),
  Tackles: z.number().nullable().exactOptional(),
  TacklesWon: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamId: z.int().nullable().exactOptional(),
  Touches: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UpdatedUtc: z.string().nullable().exactOptional(),
  YellowCards: z.number().nullable().exactOptional(),
  YellowRedCards: z.number().nullable().exactOptional(),
})

export type TeamGame = z.infer<typeof TeamGameSchema>

export const BoxScoreSchema = z.object({
  AdditionalAssistantReferee1: RefereeSchema.exactOptional(),
  AdditionalAssistantReferee2: RefereeSchema.exactOptional(),
  AssistantReferee1: RefereeSchema.exactOptional(),
  AssistantReferee2: RefereeSchema.exactOptional(),
  AwayTeamCoach: CoachSchema.exactOptional(),
  Bookings: z.array(BookingSchema).exactOptional(),
  FourthReferee: RefereeSchema.exactOptional(),
  Game: GameSchema.exactOptional(),
  Goals: z.array(GoalSchema).exactOptional(),
  HomeTeamCoach: CoachSchema.exactOptional(),
  Lineups: z.array(LineupSchema).exactOptional(),
  MainReferee: RefereeSchema.exactOptional(),
  PenaltyShootouts: z.array(PenaltyShootoutSchema).exactOptional(),
  PlayerGames: z.array(PlayerGameSchema).exactOptional(),
  TeamGames: z.array(TeamGameSchema).exactOptional(),
  VideoAssistantReferee: RefereeSchema.exactOptional(),
})

export type BoxScore = z.infer<typeof BoxScoreSchema>

export const PlayerSchema = z.object({
  BirthCity: z.string().nullable().exactOptional(),
  BirthCountry: z.string().nullable().exactOptional(),
  BirthDate: z.string().nullable().exactOptional(),
  CommonName: z.string().nullable().exactOptional(),
  DraftKingsPosition: z.string().nullable().exactOptional(),
  FirstName: z.string().nullable().exactOptional(),
  Foot: z.string().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Height: z.int().nullable().exactOptional(),
  InjuryBodyPart: z.string().nullable().exactOptional(),
  InjuryNotes: z.string().nullable().exactOptional(),
  InjuryStartDate: z.string().nullable().exactOptional(),
  InjuryStatus: z.string().nullable().exactOptional(),
  Jersey: z.int().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  Nationality: z.string().nullable().exactOptional(),
  PhotoUrl: z.string().nullable().exactOptional(),
  PlayerId: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  PositionCategory: z.string().nullable().exactOptional(),
  RotoWirePlayerID: z.int().nullable().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UsaTodayHeadshotNoBackgroundUpdated: z.string().nullable().exactOptional(),
  UsaTodayHeadshotNoBackgroundUrl: z.string().nullable().exactOptional(),
  UsaTodayHeadshotUpdated: z.string().nullable().exactOptional(),
  UsaTodayHeadshotUrl: z.string().nullable().exactOptional(),
  UsaTodayPlayerID: z.int().nullable().exactOptional(),
  Weight: z.int().nullable().exactOptional(),
})

export type Player = z.infer<typeof PlayerSchema>

export const TeamDetailSchema = z.object({
  Active: z.boolean().exactOptional(),
  Address: z.string().nullable().exactOptional(),
  AreaId: z.int().nullable().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  City: z.string().nullable().exactOptional(),
  ClubColor1: z.string().nullable().exactOptional(),
  ClubColor2: z.string().nullable().exactOptional(),
  ClubColor3: z.string().nullable().exactOptional(),
  Email: z.string().nullable().exactOptional(),
  Fax: z.string().nullable().exactOptional(),
  Founded: z.int().nullable().exactOptional(),
  FullName: z.string().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  GlobalTeamId: z.int().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Nickname1: z.string().nullable().exactOptional(),
  Nickname2: z.string().nullable().exactOptional(),
  Nickname3: z.string().nullable().exactOptional(),
  Phone: z.string().nullable().exactOptional(),
  Players: z.array(PlayerSchema).exactOptional(),
  TeamId: z.int().exactOptional(),
  Type: z.string().nullable().exactOptional(),
  VenueId: z.int().nullable().exactOptional(),
  VenueName: z.string().nullable().exactOptional(),
  Website: z.string().nullable().exactOptional(),
  WikipediaLogoUrl: z.string().nullable().exactOptional(),
  WikipediaWordMarkUrl: z.string().nullable().exactOptional(),
  Zip: z.string().nullable().exactOptional(),
})

export type TeamDetail = z.infer<typeof TeamDetailSchema>

export const CompetitionDetailSchema = z.object({
  AreaId: z.int().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  CompetitionId: z.int().exactOptional(),
  CurrentSeason: SeasonSchema.exactOptional(),
  Format: z.string().nullable().exactOptional(),
  Games: z.array(GameSchema).exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Seasons: z.array(SeasonSchema).exactOptional(),
  Teams: z.array(TeamDetailSchema).exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type CompetitionDetail = z.infer<typeof CompetitionDetailSchema>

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
  CompetitionId: z.int().nullable().exactOptional(),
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

export const MembershipSchema = z.object({
  Active: z.boolean().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
  Jersey: z.int().nullable().exactOptional(),
  MembershipId: z.int().exactOptional(),
  PlayerId: z.int().exactOptional(),
  PlayerName: z.string().nullable().exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
  TeamArea: z.string().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  TeamName: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
})

export type Membership = z.infer<typeof MembershipSchema>

export const TeamSchema = z.object({
  Active: z.boolean().exactOptional(),
  Address: z.string().nullable().exactOptional(),
  AreaId: z.int().nullable().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  City: z.string().nullable().exactOptional(),
  ClubColor1: z.string().nullable().exactOptional(),
  ClubColor2: z.string().nullable().exactOptional(),
  ClubColor3: z.string().nullable().exactOptional(),
  Email: z.string().nullable().exactOptional(),
  Fax: z.string().nullable().exactOptional(),
  Founded: z.int().nullable().exactOptional(),
  FullName: z.string().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  GlobalTeamId: z.int().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Nickname1: z.string().nullable().exactOptional(),
  Nickname2: z.string().nullable().exactOptional(),
  Nickname3: z.string().nullable().exactOptional(),
  Phone: z.string().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  Type: z.string().nullable().exactOptional(),
  VenueId: z.int().nullable().exactOptional(),
  VenueName: z.string().nullable().exactOptional(),
  Website: z.string().nullable().exactOptional(),
  WikipediaLogoUrl: z.string().nullable().exactOptional(),
  WikipediaWordMarkUrl: z.string().nullable().exactOptional(),
  Zip: z.string().nullable().exactOptional(),
})

export type Team = z.infer<typeof TeamSchema>

export const SeasonTeamSchema = z.object({
  Active: z.boolean().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  SeasonId: z.int().exactOptional(),
  SeasonTeamId: z.int().exactOptional(),
  Team: TeamSchema.exactOptional(),
  TeamId: z.int().exactOptional(),
  TeamName: z.string().nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type SeasonTeam = z.infer<typeof SeasonTeamSchema>

export const VenueSchema = z.object({
  Address: z.string().nullable().exactOptional(),
  Capacity: z.int().nullable().exactOptional(),
  City: z.string().nullable().exactOptional(),
  Country: z.string().nullable().exactOptional(),
  GeoLat: z.number().nullable().exactOptional(),
  GeoLong: z.number().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Nickname1: z.string().nullable().exactOptional(),
  Nickname2: z.string().nullable().exactOptional(),
  Open: z.boolean().exactOptional(),
  Opened: z.int().nullable().exactOptional(),
  Surface: z.string().nullable().exactOptional(),
  VenueId: z.int().exactOptional(),
  Zip: z.string().nullable().exactOptional(),
})

export type Venue = z.infer<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatActiveMembershipsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(MembershipSchema),
})

export const getFormatAreasHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(AreaSchema),
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), gameid: z.string() }),
  response: BoxScoreSchema,
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(BoxScoreSchema),
})

export const getFormatBoxScoresByCompetitionCompetitionDateHandler = defineHandler({
  param: z.object({
    format: z.enum(['xml', 'json']).default('xml'),
    competition: z.string(),
    date: z.string(),
  }),
  response: z.array(BoxScoreSchema),
})

export const getFormatBoxScoresDeltaDateMinutesHandler = defineHandler({
  param: z.object({
    format: z.enum(['xml', 'json']).default('xml'),
    date: z.string(),
    minutes: z.string(),
  }),
  response: z.array(BoxScoreSchema),
})

export const getFormatBoxScoresDeltaByCompetitionCompetitionDateMinutesHandler = defineHandler({
  param: z.object({
    format: z.enum(['xml', 'json']).default('xml'),
    competition: z.string(),
    date: z.string(),
    minutes: z.string(),
  }),
  response: z.array(BoxScoreSchema),
})

export const getFormatCompetitionDetailsCompetitionHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
  response: CompetitionDetailSchema,
})

export const getFormatCompetitionHierarchyHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(AreaSchema),
})

export const getFormatCompetitionsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(CompetitionSchema),
})

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']), date: z.string() }),
  response: z.array(DfsSlateSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatHistoricalMembershipsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(MembershipSchema),
})

export const getFormatHistoricalMembershipsByCompetitionCompetitionHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
  response: z.array(MembershipSchema),
})

export const getFormatHistoricalMembershipsByTeamTeamidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
  response: z.array(MembershipSchema),
})

export const getFormatMembershipsByCompetitionCompetitionHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), competition: z.string() }),
  response: z.array(MembershipSchema),
})

export const getFormatMembershipsByTeamTeamidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
  response: z.array(MembershipSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
  response: PlayerSchema,
})

export const getFormatPlayerGameStatsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(PlayerGameSchema),
})

export const getFormatPlayerGameStatsByPlayerDatePlayeridHandler = defineHandler({
  param: z.object({
    format: z.enum(['xml', 'json']).default('xml'),
    date: z.string(),
    playerid: z.string(),
  }),
  response: z.array(PlayerGameSchema),
})

export const getFormatPlayerSeasonStatsRoundidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
  response: z.array(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonStatsByPlayerRoundidPlayeridHandler = defineHandler({
  param: z.object({
    format: z.enum(['xml', 'json']).default('xml'),
    roundid: z.string(),
    playerid: z.string(),
  }),
  response: z.array(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonStatsByTeamRoundidTeamHandler = defineHandler({
  param: z.object({
    format: z.enum(['xml', 'json']).default('xml'),
    roundid: z.string(),
    team: z.string(),
  }),
  response: z.array(PlayerSeasonSchema),
})

export const getFormatPlayersHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(PlayerSchema),
})

export const getFormatPlayersByTeamTeamidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
  response: z.array(PlayerSchema),
})

export const getFormatRecentlyChangedMembershipsDaysHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), days: z.string() }),
  response: z.array(MembershipSchema),
})

export const getFormatScheduleRoundidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatSeasonTeamsSeasonidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }),
  response: z.array(SeasonTeamSchema),
})

export const getFormatStandingsRoundidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
  response: z.array(StandingSchema),
})

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(TeamGameSchema),
})

export const getFormatTeamSeasonStatsRoundidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
  response: z.array(TeamSeasonSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(TeamSchema),
})

export const getFormatUpcomingDfsSlatesByCompetitionCompetitionIdHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']), competitionId: z.string() }),
  response: z.array(DfsSlateSchema),
})

export const getFormatUpcomingScheduleByPlayerPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatVenuesHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(VenueSchema),
})
