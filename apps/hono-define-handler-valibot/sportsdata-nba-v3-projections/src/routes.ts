import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DepthChartSchema = v.partial(
  v.object({
    DepthChartID: v.pipe(v.number(), v.integer()),
    DepthOrder: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Position: v.nullable(v.string()),
    PositionCategory: v.nullable(v.string()),
    TeamID: v.pipe(v.number(), v.integer()),
    Updated: v.nullable(v.string()),
  }),
)

export type DepthChart = v.InferOutput<typeof DepthChartSchema>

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

export const LineupSchema = v.partial(
  v.object({
    Confirmed: v.nullable(v.boolean()),
    FirstName: v.nullable(v.string()),
    LastName: v.nullable(v.string()),
    PlayerID: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    Starting: v.nullable(v.boolean()),
    Team: v.nullable(v.string()),
    TeamID: v.pipe(v.number(), v.integer()),
  }),
)

export type Lineup = v.InferOutput<typeof LineupSchema>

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

export const PlayerGameProjectionSchema = v.partial(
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

export type PlayerGameProjection = v.InferOutput<typeof PlayerGameProjectionSchema>

export const PlayerSeasonProjectionSchema = v.partial(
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

export type PlayerSeasonProjection = v.InferOutput<typeof PlayerSeasonProjectionSchema>

export const StartingLineupsSchema = v.partial(
  v.object({
    AwayLineup: v.array(LineupSchema),
    AwayTeam: v.nullable(v.string()),
    AwayTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    GameID: v.pipe(v.number(), v.integer()),
    HomeLineup: v.array(LineupSchema),
    HomeTeam: v.nullable(v.string()),
    HomeTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    Status: v.nullable(v.string()),
  }),
)

export type StartingLineups = v.InferOutput<typeof StartingLineupsSchema>

export const TeamDepthChartSchema = v.partial(
  v.object({ DepthCharts: v.array(DepthChartSchema), TeamID: v.pipe(v.number(), v.integer()) }),
)

export type TeamDepthChart = v.InferOutput<typeof TeamDepthChartSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDepthChartsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(TeamDepthChartSchema),
})

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(DfsSlateSchema),
})

export const getFormatInjuredPlayersHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(PlayerSchema),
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

export const getFormatPlayerSeasonProjectionStatsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(PlayerSeasonProjectionSchema),
})

export const getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    playerid: v.string(),
  }),
  response: PlayerSeasonProjectionSchema,
})

export const getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    team: v.string(),
  }),
  response: v.array(PlayerSeasonProjectionSchema),
})

export const getFormatStartingLineupsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(StartingLineupsSchema),
})
