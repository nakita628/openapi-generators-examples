import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const QuarterSchema = v.partial(
  v.object({
    AwayScore: v.nullable(v.pipe(v.number(), v.integer())),
    GameID: v.pipe(v.number(), v.integer()),
    HomeScore: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    Number: v.pipe(v.number(), v.integer()),
    QuarterID: v.pipe(v.number(), v.integer()),
  }),
)

export type Quarter = v.InferOutput<typeof QuarterSchema>

export const SeriesSchema = v.partial(
  v.object({
    AwayTeamWins: v.pipe(v.number(), v.integer()),
    GameNumber: v.pipe(v.number(), v.integer()),
    HomeTeamWins: v.pipe(v.number(), v.integer()),
    MaxLength: v.pipe(v.number(), v.integer()),
  }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

export const GameSchema = v.partial(
  v.object({
    AlternateID: v.nullable(v.pipe(v.number(), v.integer())),
    Attendance: v.nullable(v.pipe(v.number(), v.integer())),
    AwayRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeam: v.nullable(v.string()),
    AwayTeamID: v.pipe(v.number(), v.integer()),
    AwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    Channel: v.nullable(v.string()),
    CrewChiefID: v.nullable(v.pipe(v.number(), v.integer())),
    DateTime: v.nullable(v.string()),
    DateTimeUTC: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    GameEndDateTime: v.nullable(v.string()),
    GameID: v.pipe(v.number(), v.integer()),
    GlobalAwayTeamID: v.pipe(v.number(), v.integer()),
    GlobalGameID: v.pipe(v.number(), v.integer()),
    GlobalHomeTeamID: v.pipe(v.number(), v.integer()),
    HomeRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeam: v.nullable(v.string()),
    HomeTeamID: v.pipe(v.number(), v.integer()),
    HomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    IsClosed: v.boolean(),
    LastPlay: v.nullable(v.string()),
    NeutralVenue: v.nullable(v.boolean()),
    OverPayout: v.nullable(v.pipe(v.number(), v.integer())),
    OverUnder: v.nullable(v.number()),
    PointSpread: v.nullable(v.number()),
    PointSpreadAwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    PointSpreadHomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    Quarter: v.nullable(v.string()),
    Quarters: v.array(QuarterSchema),
    RefereeID: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    SeriesInfo: SeriesSchema,
    StadiumID: v.nullable(v.pipe(v.number(), v.integer())),
    Status: v.nullable(v.string()),
    TimeRemainingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
    TimeRemainingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    UmpireID: v.nullable(v.pipe(v.number(), v.integer())),
    UnderPayout: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
  }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const PlayerGameSchema = v.partial(
  v.object({
    Assists: v.nullable(v.number()),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.number()),
    BlocksPercentage: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DefensiveRebounds: v.nullable(v.number()),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    DoubleDoubles: v.nullable(v.number()),
    DraftKingsPosition: v.nullable(v.string()),
    DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FanDuelPosition: v.nullable(v.string()),
    FanDuelSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyDataSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyDraftPosition: v.nullable(v.string()),
    FantasyDraftSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsFantasyDraft: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.number()),
    FieldGoalsMade: v.nullable(v.number()),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.number()),
    FreeThrowsMade: v.nullable(v.number()),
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
    IsClosed: v.boolean(),
    IsGameOver: v.boolean(),
    LineupConfirmed: v.nullable(v.boolean()),
    LineupStatus: v.nullable(v.string()),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.number()),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentPositionRank: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentRank: v.nullable(v.pipe(v.number(), v.integer())),
    PersonalFouls: v.nullable(v.number()),
    PlayerEfficiencyRating: v.nullable(v.number()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    PlusMinus: v.nullable(v.number()),
    Points: v.nullable(v.number()),
    Position: v.nullable(v.string()),
    Rebounds: v.nullable(v.number()),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    Seconds: v.nullable(v.pipe(v.number(), v.integer())),
    Started: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.number()),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.number()),
    ThreePointersMade: v.nullable(v.number()),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TripleDoubles: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.number()),
    TwoPointersAttempted: v.nullable(v.number()),
    TwoPointersMade: v.nullable(v.number()),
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
    Assists: v.nullable(v.number()),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.number()),
    BlocksPercentage: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DefensiveRebounds: v.nullable(v.number()),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    DoubleDoubles: v.nullable(v.number()),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsFantasyDraft: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.number()),
    FieldGoalsMade: v.nullable(v.number()),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.number()),
    FreeThrowsMade: v.nullable(v.number()),
    FreeThrowsPercentage: v.nullable(v.number()),
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalOpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeOrAway: v.nullable(v.string()),
    IsClosed: v.boolean(),
    IsGameOver: v.boolean(),
    LineupConfirmed: v.nullable(v.boolean()),
    LineupStatus: v.nullable(v.string()),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.number()),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    PersonalFouls: v.nullable(v.number()),
    PlayerEfficiencyRating: v.nullable(v.number()),
    PlusMinus: v.nullable(v.number()),
    Points: v.nullable(v.number()),
    Possessions: v.nullable(v.number()),
    Rebounds: v.nullable(v.number()),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    Seconds: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.number()),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.number()),
    ThreePointersMade: v.nullable(v.number()),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TripleDoubles: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.number()),
    TwoPointersAttempted: v.nullable(v.number()),
    TwoPointersMade: v.nullable(v.number()),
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
    PlayerGames: v.array(PlayerGameSchema),
    Quarters: v.array(QuarterSchema),
    TeamGames: v.array(TeamGameSchema),
  }),
)

export type BoxScore = v.InferOutput<typeof BoxScoreSchema>

export const DfsSlateGameSchema = v.partial(
  v.object({
    Game: GameSchema,
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    OperatorGameID: v.nullable(v.pipe(v.number(), v.integer())),
    RemovedByOperator: v.nullable(v.boolean()),
    SlateGameID: v.pipe(v.number(), v.integer()),
    SlateID: v.pipe(v.number(), v.integer()),
  }),
)

export type DfsSlateGame = v.InferOutput<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = v.partial(
  v.object({
    OperatorPlayerID: v.nullable(v.string()),
    OperatorPlayerName: v.nullable(v.string()),
    OperatorPosition: v.nullable(v.string()),
    OperatorRosterSlots: v.array(v.nullable(v.string())),
    OperatorSalary: v.nullable(v.pipe(v.number(), v.integer())),
    OperatorSlatePlayerID: v.nullable(v.string()),
    PlayerGameProjectionStatID: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    RemovedByOperator: v.nullable(v.boolean()),
    SlateGameID: v.nullable(v.pipe(v.number(), v.integer())),
    SlateID: v.pipe(v.number(), v.integer()),
    SlatePlayerID: v.pipe(v.number(), v.integer()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type DfsSlatePlayer = v.InferOutput<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = v.partial(
  v.object({
    DfsSlateGames: v.array(DfsSlateGameSchema),
    DfsSlatePlayers: v.array(DfsSlatePlayerSchema),
    IsMultiDaySlate: v.nullable(v.boolean()),
    NumberOfGames: v.nullable(v.pipe(v.number(), v.integer())),
    Operator: v.nullable(v.string()),
    OperatorDay: v.nullable(v.string()),
    OperatorGameType: v.nullable(v.string()),
    OperatorName: v.nullable(v.string()),
    OperatorSlateID: v.nullable(v.pipe(v.number(), v.integer())),
    OperatorStartTime: v.nullable(v.string()),
    RemovedByOperator: v.nullable(v.boolean()),
    SalaryCap: v.nullable(v.pipe(v.number(), v.integer())),
    SlateID: v.pipe(v.number(), v.integer()),
    SlateRosterSlots: v.array(v.nullable(v.string())),
  }),
)

export type DfsSlate = v.InferOutput<typeof DfsSlateSchema>

export const NewsSchema = v.partial(
  v.object({
    Author: v.nullable(v.string()),
    Categories: v.nullable(v.string()),
    Content: v.nullable(v.string()),
    NewsID: v.pipe(v.number(), v.integer()),
    OriginalSource: v.nullable(v.string()),
    OriginalSourceUrl: v.nullable(v.string()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerID2: v.nullable(v.pipe(v.number(), v.integer())),
    Source: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    Team2: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    TeamID2: v.nullable(v.pipe(v.number(), v.integer())),
    TermsOfUse: v.nullable(v.string()),
    TimeAgo: v.nullable(v.string()),
    Title: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
    Url: v.nullable(v.string()),
  }),
)

export type News = v.InferOutput<typeof NewsSchema>

export const OpponentSeasonSchema = v.partial(
  v.object({
    Assists: v.nullable(v.number()),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.number()),
    BlocksPercentage: v.nullable(v.number()),
    DefensiveRebounds: v.nullable(v.number()),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    DoubleDoubles: v.nullable(v.number()),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsFantasyDraft: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.number()),
    FieldGoalsMade: v.nullable(v.number()),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.number()),
    FreeThrowsMade: v.nullable(v.number()),
    FreeThrowsPercentage: v.nullable(v.number()),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    IsClosed: v.boolean(),
    LineupConfirmed: v.nullable(v.boolean()),
    LineupStatus: v.nullable(v.string()),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.number()),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    OpponentPosition: v.nullable(v.string()),
    PersonalFouls: v.nullable(v.number()),
    PlayerEfficiencyRating: v.nullable(v.number()),
    PlusMinus: v.nullable(v.number()),
    Points: v.nullable(v.number()),
    Possessions: v.nullable(v.number()),
    Rebounds: v.nullable(v.number()),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    Seconds: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.number()),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.number()),
    ThreePointersMade: v.nullable(v.number()),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TripleDoubles: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.number()),
    TwoPointersAttempted: v.nullable(v.number()),
    TwoPointersMade: v.nullable(v.number()),
    TwoPointersPercentage: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    UsageRatePercentage: v.nullable(v.number()),
    Wins: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type OpponentSeason = v.InferOutput<typeof OpponentSeasonSchema>

export const PlayerSchema = v.partial(
  v.object({
    BirthCity: v.nullable(v.string()),
    BirthCountry: v.nullable(v.string()),
    BirthDate: v.nullable(v.string()),
    BirthState: v.nullable(v.string()),
    College: v.nullable(v.string()),
    DepthChartOrder: v.nullable(v.pipe(v.number(), v.integer())),
    DepthChartPosition: v.nullable(v.string()),
    DraftKingsName: v.nullable(v.string()),
    DraftKingsPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Experience: v.nullable(v.pipe(v.number(), v.integer())),
    FanDuelName: v.nullable(v.string()),
    FanDuelPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyAlarmPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyDraftName: v.nullable(v.string()),
    FantasyDraftPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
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
    NbaDotComPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    PhotoUrl: v.nullable(v.string()),
    PlayerID: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    PositionCategory: v.nullable(v.string()),
    RotoWirePlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    RotoworldPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Salary: v.nullable(v.pipe(v.number(), v.integer())),
    SportRadarPlayerID: v.nullable(v.string()),
    SportsDataID: v.nullable(v.string()),
    SportsDirectPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    StatsPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Status: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    UsaTodayHeadshotNoBackgroundUpdated: v.nullable(v.string()),
    UsaTodayHeadshotNoBackgroundUrl: v.nullable(v.string()),
    UsaTodayHeadshotUpdated: v.nullable(v.string()),
    UsaTodayHeadshotUrl: v.nullable(v.string()),
    UsaTodayPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Weight: v.nullable(v.pipe(v.number(), v.integer())),
    XmlTeamPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    YahooName: v.nullable(v.string()),
    YahooPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const PlayerInfoSchema = v.partial(
  v.object({
    Name: v.nullable(v.string()),
    PlayerID: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type PlayerInfo = v.InferOutput<typeof PlayerInfoSchema>

export const PlayerSeasonSchema = v.partial(
  v.object({
    Assists: v.nullable(v.number()),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.number()),
    BlocksPercentage: v.nullable(v.number()),
    DefensiveRebounds: v.nullable(v.number()),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    DoubleDoubles: v.nullable(v.number()),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsFantasyDraft: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.number()),
    FieldGoalsMade: v.nullable(v.number()),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.number()),
    FreeThrowsMade: v.nullable(v.number()),
    FreeThrowsPercentage: v.nullable(v.number()),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    IsClosed: v.boolean(),
    LineupConfirmed: v.nullable(v.boolean()),
    LineupStatus: v.nullable(v.string()),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.number()),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    PersonalFouls: v.nullable(v.number()),
    PlayerEfficiencyRating: v.nullable(v.number()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    PlusMinus: v.nullable(v.number()),
    Points: v.nullable(v.number()),
    Position: v.nullable(v.string()),
    Rebounds: v.nullable(v.number()),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    Seconds: v.nullable(v.pipe(v.number(), v.integer())),
    Started: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.number()),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.number()),
    ThreePointersMade: v.nullable(v.number()),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TripleDoubles: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.number()),
    TwoPointersAttempted: v.nullable(v.number()),
    TwoPointersMade: v.nullable(v.number()),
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
    SeasonType: v.nullable(v.string()),
    StartYear: v.pipe(v.number(), v.integer()),
  }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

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

export const StandingSchema = v.partial(
  v.object({
    AwayLosses: v.nullable(v.pipe(v.number(), v.integer())),
    AwayWins: v.nullable(v.pipe(v.number(), v.integer())),
    City: v.nullable(v.string()),
    Conference: v.nullable(v.string()),
    ConferenceLosses: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceRank: v.nullable(v.pipe(v.number(), v.integer())),
    ConferenceWins: v.nullable(v.pipe(v.number(), v.integer())),
    Division: v.nullable(v.string()),
    DivisionLosses: v.nullable(v.pipe(v.number(), v.integer())),
    DivisionRank: v.nullable(v.pipe(v.number(), v.integer())),
    DivisionWins: v.nullable(v.pipe(v.number(), v.integer())),
    GamesBack: v.nullable(v.number()),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeLosses: v.nullable(v.pipe(v.number(), v.integer())),
    HomeWins: v.nullable(v.pipe(v.number(), v.integer())),
    Key: v.nullable(v.string()),
    LastTenLosses: v.nullable(v.pipe(v.number(), v.integer())),
    LastTenWins: v.nullable(v.pipe(v.number(), v.integer())),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    Percentage: v.nullable(v.number()),
    PointsPerGameAgainst: v.nullable(v.number()),
    PointsPerGameFor: v.nullable(v.number()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    Streak: v.nullable(v.pipe(v.number(), v.integer())),
    StreakDescription: v.nullable(v.string()),
    TeamID: v.pipe(v.number(), v.integer()),
    Wins: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Standing = v.InferOutput<typeof StandingSchema>

export const TeamSchema = v.partial(
  v.object({
    Active: v.boolean(),
    City: v.nullable(v.string()),
    Conference: v.nullable(v.string()),
    Division: v.nullable(v.string()),
    GlobalTeamID: v.pipe(v.number(), v.integer()),
    Key: v.nullable(v.string()),
    LeagueID: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    NbaDotComTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    PrimaryColor: v.nullable(v.string()),
    QuaternaryColor: v.nullable(v.string()),
    SecondaryColor: v.nullable(v.string()),
    StadiumID: v.nullable(v.pipe(v.number(), v.integer())),
    TeamID: v.pipe(v.number(), v.integer()),
    TertiaryColor: v.nullable(v.string()),
    WikipediaLogoUrl: v.nullable(v.string()),
    WikipediaWordMarkUrl: v.nullable(v.string()),
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamSeasonSchema = v.partial(
  v.object({
    Assists: v.nullable(v.number()),
    AssistsPercentage: v.nullable(v.number()),
    BlockedShots: v.nullable(v.number()),
    BlocksPercentage: v.nullable(v.number()),
    DefensiveRebounds: v.nullable(v.number()),
    DefensiveReboundsPercentage: v.nullable(v.number()),
    DoubleDoubles: v.nullable(v.number()),
    EffectiveFieldGoalsPercentage: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsFantasyDraft: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldGoalsAttempted: v.nullable(v.number()),
    FieldGoalsMade: v.nullable(v.number()),
    FieldGoalsPercentage: v.nullable(v.number()),
    FreeThrowsAttempted: v.nullable(v.number()),
    FreeThrowsMade: v.nullable(v.number()),
    FreeThrowsPercentage: v.nullable(v.number()),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    IsClosed: v.boolean(),
    LineupConfirmed: v.nullable(v.boolean()),
    LineupStatus: v.nullable(v.string()),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Minutes: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    OffensiveRebounds: v.nullable(v.number()),
    OffensiveReboundsPercentage: v.nullable(v.number()),
    OpponentPosition: v.nullable(v.string()),
    OpponentStat: OpponentSeasonSchema,
    PersonalFouls: v.nullable(v.number()),
    PlayerEfficiencyRating: v.nullable(v.number()),
    PlusMinus: v.nullable(v.number()),
    Points: v.nullable(v.number()),
    Possessions: v.nullable(v.number()),
    Rebounds: v.nullable(v.number()),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    Seconds: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    Steals: v.nullable(v.number()),
    StealsPercentage: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThreePointersAttempted: v.nullable(v.number()),
    ThreePointersMade: v.nullable(v.number()),
    ThreePointersPercentage: v.nullable(v.number()),
    TotalReboundsPercentage: v.nullable(v.number()),
    TripleDoubles: v.nullable(v.number()),
    TrueShootingAttempts: v.nullable(v.number()),
    TrueShootingPercentage: v.nullable(v.number()),
    TurnOversPercentage: v.nullable(v.number()),
    Turnovers: v.nullable(v.number()),
    TwoPointersAttempted: v.nullable(v.number()),
    TwoPointersMade: v.nullable(v.number()),
    TwoPointersPercentage: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    UsageRatePercentage: v.nullable(v.number()),
    Wins: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type TeamSeason = v.InferOutput<typeof TeamSeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAllStarsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(PlayerInfoSchema),
})

export const getFormatAllTeamsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(TeamSchema),
})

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

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(DfsSlateSchema),
})

export const getFormatFreeAgentsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(PlayerSchema),
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatNewsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(NewsSchema),
})

export const getFormatNewsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(NewsSchema),
})

export const getFormatNewsByPlayerIDPlayeridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
  response: v.array(NewsSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
  response: PlayerSchema,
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
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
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
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(StadiumSchema),
})

export const getFormatStandingsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(StandingSchema),
})

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(TeamGameSchema),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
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

export const getFormatTeamStatsAllowedByPositionSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(TeamSeasonSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(TeamSchema),
})
