import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PeriodSchema = v.partial(
  v.object({
    AwayScore: v.nullable(v.pipe(v.number(), v.integer())),
    GameID: v.pipe(v.number(), v.integer()),
    HomeScore: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    Number: v.pipe(v.number(), v.integer()),
    PeriodID: v.pipe(v.number(), v.integer()),
    Type: v.nullable(v.string()),
  }),
)

export type Period = v.InferOutput<typeof PeriodSchema>

export const StadiumSchema = v.partial(
  v.object({
    Active: v.boolean(),
    Address: v.nullable(v.string()),
    Capacity: v.nullable(v.pipe(v.number(), v.integer())),
    City: v.nullable(v.string()),
    Country: v.nullable(v.string()),
    GeoLat: v.nullable(v.number()),
    GeoLong: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    StadiumID: v.pipe(v.number(), v.integer()),
    State: v.nullable(v.string()),
    Zip: v.nullable(v.string()),
  }),
)

export type Stadium = v.InferOutput<typeof StadiumSchema>

export const GameSchema = v.partial(
  v.object({
    Attendance: v.nullable(v.pipe(v.number(), v.integer())),
    AwayPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    AwayRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeam: v.nullable(v.string()),
    AwayTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamPreviousGameID: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamPreviousGlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamSeed: v.nullable(v.pipe(v.number(), v.integer())),
    BottomTeamPreviousGameId: v.nullable(v.pipe(v.number(), v.integer())),
    Bracket: v.nullable(v.string()),
    Channel: v.nullable(v.string()),
    DateTime: v.nullable(v.string()),
    DateTimeUTC: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    GameEndDateTime: v.nullable(v.string()),
    GameID: v.pipe(v.number(), v.integer()),
    GlobalAwayTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameID: v.pipe(v.number(), v.integer()),
    GlobalHomeTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomePointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    HomeRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeam: v.nullable(v.string()),
    HomeTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamPreviousGameID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamPreviousGlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamSeed: v.nullable(v.pipe(v.number(), v.integer())),
    IsClosed: v.boolean(),
    NeutralVenue: v.nullable(v.boolean()),
    OverPayout: v.nullable(v.pipe(v.number(), v.integer())),
    OverUnder: v.nullable(v.number()),
    Period: v.nullable(v.string()),
    Periods: v.array(PeriodSchema),
    PointSpread: v.nullable(v.number()),
    Round: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    Stadium: StadiumSchema,
    Status: v.nullable(v.string()),
    TimeRemainingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
    TimeRemainingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    TopTeamPreviousGameId: v.nullable(v.pipe(v.number(), v.integer())),
    TournamentDisplayOrder: v.nullable(v.pipe(v.number(), v.integer())),
    TournamentDisplayOrderForHomeTeam: v.nullable(v.string()),
    TournamentID: v.nullable(v.pipe(v.number(), v.integer())),
    UnderPayout: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
  }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const PlayerGameSchema = v.partial(
  v.object({
    Assists: v.nullable(v.pipe(v.number(), v.integer())),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.pipe(v.number(), v.integer())),
    BlocksPercentage: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DefensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    DraftKingsPosition: v.nullable(v.string()),
    DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FanDuelPosition: v.nullable(v.string()),
    FanDuelSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyDataSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsPercentage: v.nullable(v.number()),
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalOpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeOrAway: v.nullable(v.string()),
    InjuryBodyPart: v.nullable(v.string()),
    InjuryNotes: v.nullable(v.string()),
    InjuryStartDate: v.nullable(v.string()),
    InjuryStatus: v.nullable(v.string()),
    IsGameOver: v.boolean(),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentPositionRank: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentRank: v.nullable(v.pipe(v.number(), v.integer())),
    PersonalFouls: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerEfficiencyRating: v.nullable(v.number()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Points: v.nullable(v.pipe(v.number(), v.integer())),
    Position: v.nullable(v.string()),
    Rebounds: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.pipe(v.number(), v.integer())),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersPercentage: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    UsageRatePercentage: v.nullable(v.number()),
    YahooPosition: v.nullable(v.string()),
    YahooSalary: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type PlayerGame = v.InferOutput<typeof PlayerGameSchema>

export const TeamGameSchema = v.partial(
  v.object({
    Assists: v.nullable(v.pipe(v.number(), v.integer())),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.pipe(v.number(), v.integer())),
    BlocksPercentage: v.nullable(v.number()),
    ConferenceLosses: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceWins: v.nullable(v.pipe(v.number(), v.integer())),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DefensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsPercentage: v.nullable(v.number()),
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalOpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeOrAway: v.nullable(v.string()),
    IsGameOver: v.boolean(),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    PersonalFouls: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerEfficiencyRating: v.nullable(v.number()),
    Points: v.nullable(v.pipe(v.number(), v.integer())),
    Possessions: v.nullable(v.number()),
    Rebounds: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.pipe(v.number(), v.integer())),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersPercentage: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    UsageRatePercentage: v.nullable(v.number()),
    Wins: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type TeamGame = v.InferOutput<typeof TeamGameSchema>

export const BoxScoreSchema = v.partial(
  v.object({
    Game: GameSchema,
    Periods: v.array(PeriodSchema),
    PlayerGames: v.array(PlayerGameSchema),
    TeamGames: v.array(TeamGameSchema),
  }),
)

export type BoxScore = v.InferOutput<typeof BoxScoreSchema>

export const TeamSchema = v.partial(
  v.object({
    Active: v.boolean(),
    ApRank: v.nullable(v.pipe(v.number(), v.integer())),
    Conference: v.nullable(v.string()),
    ConferenceID: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceLosses: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceWins: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.pipe(v.number(), v.integer()),
    Key: v.nullable(v.string()),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    School: v.nullable(v.string()),
    ShortDisplayName: v.nullable(v.string()),
    Stadium: StadiumSchema,
    TeamID: v.pipe(v.number(), v.integer()),
    TeamLogoUrl: v.nullable(v.string()),
    Wins: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const ConferenceSchema = v.partial(
  v.object({
    ConferenceID: v.pipe(v.number(), v.integer()),
    Name: v.nullable(v.string()),
    Teams: v.array(TeamSchema),
  }),
)

export type Conference = v.InferOutput<typeof ConferenceSchema>

export const PlayerSchema = v.partial(
  v.object({
    BirthCity: v.nullable(v.string()),
    BirthState: v.nullable(v.string()),
    Class: v.nullable(v.string()),
    FantasyAlarmPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    FirstName: v.nullable(v.string()),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Height: v.nullable(v.pipe(v.number(), v.integer())),
    HighSchool: v.nullable(v.string()),
    InjuryBodyPart: v.nullable(v.string()),
    InjuryNotes: v.nullable(v.string()),
    InjuryStartDate: v.nullable(v.string()),
    InjuryStatus: v.nullable(v.string()),
    Jersey: v.nullable(v.pipe(v.number(), v.integer())),
    LastName: v.nullable(v.string()),
    PlayerID: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    RotoWirePlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    RotoworldPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    SportRadarPlayerID: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Weight: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const PlayerGameProjectionSchema = v.partial(
  v.object({
    Assists: v.nullable(v.pipe(v.number(), v.integer())),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.pipe(v.number(), v.integer())),
    BlocksPercentage: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DefensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    DraftKingsPosition: v.nullable(v.string()),
    DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FanDuelPosition: v.nullable(v.string()),
    FanDuelSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyDataSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsPercentage: v.nullable(v.number()),
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalOpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeOrAway: v.nullable(v.string()),
    InjuryBodyPart: v.nullable(v.string()),
    InjuryNotes: v.nullable(v.string()),
    InjuryStartDate: v.nullable(v.string()),
    InjuryStatus: v.nullable(v.string()),
    IsGameOver: v.boolean(),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentPositionRank: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentRank: v.nullable(v.pipe(v.number(), v.integer())),
    PersonalFouls: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerEfficiencyRating: v.nullable(v.number()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Points: v.nullable(v.pipe(v.number(), v.integer())),
    Position: v.nullable(v.string()),
    Rebounds: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.pipe(v.number(), v.integer())),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersPercentage: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    UsageRatePercentage: v.nullable(v.number()),
    YahooPosition: v.nullable(v.string()),
    YahooSalary: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type PlayerGameProjection = v.InferOutput<typeof PlayerGameProjectionSchema>

export const PlayerSeasonSchema = v.partial(
  v.object({
    Assists: v.nullable(v.pipe(v.number(), v.integer())),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.pipe(v.number(), v.integer())),
    BlocksPercentage: v.nullable(v.number()),
    DefensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsPercentage: v.nullable(v.number()),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    PersonalFouls: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerEfficiencyRating: v.nullable(v.number()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Points: v.nullable(v.pipe(v.number(), v.integer())),
    Position: v.nullable(v.string()),
    Rebounds: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.pipe(v.number(), v.integer())),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersPercentage: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    UsageRatePercentage: v.nullable(v.number()),
  }),
)

export type PlayerSeason = v.InferOutput<typeof PlayerSeasonSchema>

export const SeasonSchema = v.partial(
  v.object({
    ApiSeason: v.nullable(v.string()),
    Description: v.nullable(v.string()),
    EndYear: v.pipe(v.number(), v.integer()),
    PostSeasonStartDate: v.nullable(v.string()),
    RegularSeasonStartDate: v.nullable(v.string()),
    Season: v.pipe(v.number(), v.integer()),
    StartYear: v.pipe(v.number(), v.integer()),
  }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const TeamSeasonSchema = v.partial(
  v.object({
    Assists: v.nullable(v.pipe(v.number(), v.integer())),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.pipe(v.number(), v.integer())),
    BlocksPercentage: v.nullable(v.number()),
    ConferenceLosses: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceWins: v.nullable(v.pipe(v.number(), v.integer())),
    DefensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FreeThrowsPercentage: v.nullable(v.number()),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.pipe(v.number(), v.integer())),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    PersonalFouls: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerEfficiencyRating: v.nullable(v.number()),
    Points: v.nullable(v.pipe(v.number(), v.integer())),
    Possessions: v.nullable(v.number()),
    Rebounds: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.pipe(v.number(), v.integer())),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersMade: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointersPercentage: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    UsageRatePercentage: v.nullable(v.number()),
    Wins: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type TeamSeason = v.InferOutput<typeof TeamSeasonSchema>

export const TournamentSchema = v.partial(
  v.object({
    Games: v.array(GameSchema),
    LeftBottomBracketConference: v.nullable(v.string()),
    LeftTopBracketConference: v.nullable(v.string()),
    Location: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    RightBottomBracketConference: v.nullable(v.string()),
    RightTopBracketConference: v.nullable(v.string()),
    Season: v.pipe(v.number(), v.integer()),
    TournamentID: v.pipe(v.number(), v.integer()),
  }),
)

export type Tournament = v.InferOutput<typeof TournamentSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAreAnyGamesInProgressHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.boolean(),
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }),
  response: BoxScoreSchema,
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(BoxScoreSchema),
})

export const getFormatBoxScoresDeltaDateMinutesHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    date: v.string(),
    minutes: v.string(),
  }),
  response: v.array(BoxScoreSchema),
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: SeasonSchema,
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatInjuredPlayersHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(PlayerSchema),
})

export const getFormatLeagueHierarchyHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(ConferenceSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
  response: PlayerSchema,
})

export const getFormatPlayerGameProjectionStatsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(PlayerGameProjectionSchema),
})

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    date: v.string(),
    playerid: v.string(),
  }),
  response: PlayerGameProjectionSchema,
})

export const getFormatPlayerGameStatsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(PlayerGameSchema),
})

export const getFormatPlayerGameStatsByPlayerDatePlayeridHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    date: v.string(),
    playerid: v.string(),
  }),
  response: PlayerGameSchema,
})

export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesHandler = defineHandler({
  param: v.object({
    format: v.picklist(['XML', 'JSON']),
    season: v.string(),
    playerid: v.string(),
    numberofgames: v.string(),
  }),
  response: v.array(PlayerGameSchema),
})

export const getFormatPlayerSeasonStatsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonStatsByPlayerSeasonPlayeridHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    playerid: v.string(),
  }),
  response: PlayerSeasonSchema,
})

export const getFormatPlayerSeasonStatsByTeamSeasonTeamHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    team: v.string(),
  }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatPlayersHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(PlayerSchema),
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), team: v.string() }),
  response: v.array(PlayerSchema),
})

export const getFormatStadiumsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(StadiumSchema),
})

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(TeamGameSchema),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: v.object({
    format: v.picklist(['XML', 'JSON']),
    season: v.string(),
    teamid: v.string(),
    numberofgames: v.string(),
  }),
  response: v.array(TeamGameSchema),
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(TeamSeasonSchema),
})

export const getFormatTournamentSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: TournamentSchema,
})

export const getFormatTeamsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(TeamSchema),
})
