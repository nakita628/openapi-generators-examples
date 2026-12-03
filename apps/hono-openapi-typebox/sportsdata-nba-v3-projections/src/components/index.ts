import { Type, type Static } from 'typebox'

export const DepthChartSchema = Type.Object(
  {
    DepthChartID: Type.Optional(Type.Integer()),
    DepthOrder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PositionCategory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Integer()),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'DepthChart' },
)

export type DepthChart = Static<typeof DepthChartSchema>

export const QuarterSchema = Type.Object(
  {
    AwayScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    HomeScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Number: Type.Optional(Type.Integer()),
    QuarterID: Type.Optional(Type.Integer()),
  },
  { ref: 'Quarter' },
)

export type Quarter = Static<typeof QuarterSchema>

export const SeriesSchema = Type.Object(
  {
    AwayTeamWins: Type.Optional(Type.Integer()),
    GameNumber: Type.Optional(Type.Integer()),
    HomeTeamWins: Type.Optional(Type.Integer()),
    MaxLength: Type.Optional(Type.Integer()),
  },
  { ref: 'Series' },
)

export type Series = Static<typeof SeriesSchema>

export const GameSchema = Type.Object(
  {
    AlternateID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Attendance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamID: Type.Optional(Type.Integer()),
    AwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Channel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CrewChiefID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTimeUTC: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameEndDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    GlobalAwayTeamID: Type.Optional(Type.Integer()),
    GlobalGameID: Type.Optional(Type.Integer()),
    GlobalHomeTeamID: Type.Optional(Type.Integer()),
    HomeRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamID: Type.Optional(Type.Integer()),
    HomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsClosed: Type.Optional(Type.Boolean()),
    LastPlay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NeutralVenue: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    OverPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OverUnder: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PointSpread: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PointSpreadAwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PointSpreadHomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Quarter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Quarters: Type.Optional(Type.Array(QuarterSchema)),
    RefereeID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    SeriesInfo: Type.Optional(SeriesSchema),
    StadiumID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    UmpireID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    UnderPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const DfsSlateGameSchema = Type.Object(
  {
    Game: Type.Optional(GameSchema),
    GameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OperatorGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RemovedByOperator: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SlateGameID: Type.Optional(Type.Integer()),
    SlateID: Type.Optional(Type.Integer()),
  },
  { ref: 'DfsSlateGame' },
)

export type DfsSlateGame = Static<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = Type.Object(
  {
    OperatorPlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorPlayerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorRosterSlots: Type.Optional(Type.Array(Type.Union([Type.String(), Type.Null()]))),
    OperatorSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OperatorSlatePlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerGameProjectionStatID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RemovedByOperator: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SlateGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SlateID: Type.Optional(Type.Integer()),
    SlatePlayerID: Type.Optional(Type.Integer()),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'DfsSlatePlayer' },
)

export type DfsSlatePlayer = Static<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = Type.Object(
  {
    DfsSlateGames: Type.Optional(Type.Array(DfsSlateGameSchema)),
    DfsSlatePlayers: Type.Optional(Type.Array(DfsSlatePlayerSchema)),
    IsMultiDaySlate: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    NumberOfGames: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Operator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorDay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorGameType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorSlateID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OperatorStartTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RemovedByOperator: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SalaryCap: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SlateID: Type.Optional(Type.Integer()),
    SlateRosterSlots: Type.Optional(Type.Array(Type.Union([Type.String(), Type.Null()]))),
  },
  { ref: 'DfsSlate' },
)

export type DfsSlate = Static<typeof DfsSlateSchema>

export const LineupSchema = Type.Object(
  {
    Confirmed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Starting: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Integer()),
  },
  { ref: 'Lineup' },
)

export type Lineup = Static<typeof LineupSchema>

export const PlayerSchema = Type.Object(
  {
    BirthCity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthCountry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthState: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    College: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DepthChartOrder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DepthChartPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Experience: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FanDuelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FanDuelPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyAlarmPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyDraftName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FantasyDraftPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HighSchool: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryBodyPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Jersey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NbaDotComPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PhotoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PositionCategory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RotoWirePlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RotoworldPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Salary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SportRadarPlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SportsDataID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SportsDirectPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StatsPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    UsaTodayHeadshotNoBackgroundUpdated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsaTodayHeadshotNoBackgroundUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsaTodayHeadshotUpdated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsaTodayHeadshotUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsaTodayPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    XmlTeamPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    YahooName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YahooPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Player' },
)

export type Player = Static<typeof PlayerSchema>

export const PlayerGameProjectionSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    AssistsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlockedShots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlocksPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DefensiveRebounds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DefensiveReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DoubleDoubles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DraftKingsPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    EffectiveFieldGoalsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FanDuelPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FanDuelSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyDataSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyDraftPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FantasyDraftSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFantasyDraft: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FieldGoalsAttempted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FieldGoalsMade: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FieldGoalsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FreeThrowsAttempted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FreeThrowsMade: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FreeThrowsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalOpponentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeOrAway: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryBodyPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsClosed: Type.Optional(Type.Boolean()),
    IsGameOver: Type.Optional(Type.Boolean()),
    LineupConfirmed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    LineupStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Minutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OffensiveRebounds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OffensiveReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Opponent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpponentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OpponentPositionRank: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OpponentRank: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PersonalFouls: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerEfficiencyRating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlusMinus: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Points: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Rebounds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Season: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SeasonType: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Seconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Started: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StatID: Type.Optional(Type.Integer()),
    Steals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StealsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ThreePointersAttempted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ThreePointersMade: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ThreePointersPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TripleDoubles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueShootingAttempts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueShootingPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TurnOversPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Turnovers: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TwoPointersAttempted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TwoPointersMade: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TwoPointersPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsageRatePercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    YahooPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YahooSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PlayerGameProjection' },
)

export type PlayerGameProjection = Static<typeof PlayerGameProjectionSchema>

export const PlayerSeasonProjectionSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    AssistsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlockedShots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlocksPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DefensiveRebounds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DefensiveReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DoubleDoubles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    EffectiveFieldGoalsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFantasyDraft: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FieldGoalsAttempted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FieldGoalsMade: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FieldGoalsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FreeThrowsAttempted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FreeThrowsMade: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FreeThrowsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsClosed: Type.Optional(Type.Boolean()),
    LineupConfirmed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    LineupStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Minutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OffensiveRebounds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OffensiveReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PersonalFouls: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerEfficiencyRating: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlusMinus: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Points: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Rebounds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Season: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SeasonType: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Seconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Started: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StatID: Type.Optional(Type.Integer()),
    Steals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StealsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ThreePointersAttempted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ThreePointersMade: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ThreePointersPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalReboundsPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TripleDoubles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueShootingAttempts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueShootingPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TurnOversPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Turnovers: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TwoPointersAttempted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TwoPointersMade: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TwoPointersPercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsageRatePercentage: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'PlayerSeasonProjection' },
)

export type PlayerSeasonProjection = Static<typeof PlayerSeasonProjectionSchema>

export const StartingLineupsSchema = Type.Object(
  {
    AwayLineup: Type.Optional(Type.Array(LineupSchema)),
    AwayTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    HomeLineup: Type.Optional(Type.Array(LineupSchema)),
    HomeTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StartingLineups' },
)

export type StartingLineups = Static<typeof StartingLineupsSchema>

export const TeamDepthChartSchema = Type.Object(
  {
    DepthCharts: Type.Optional(Type.Array(DepthChartSchema)),
    TeamID: Type.Optional(Type.Integer()),
  },
  { ref: 'TeamDepthChart' },
)

export type TeamDepthChart = Static<typeof TeamDepthChartSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
