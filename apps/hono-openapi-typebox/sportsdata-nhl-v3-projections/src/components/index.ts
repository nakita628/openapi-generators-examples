import { Type, type Static } from 'typebox'

export const PenaltySchema = Type.Object(
  {
    BenchPenaltyServedByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DrawnByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DrawnByTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsBenchPenalty: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    PenalizedPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PenalizedTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PenaltyID: Type.Optional(Type.Integer()),
    PenaltyMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PeriodID: Type.Optional(Type.Integer()),
    Sequence: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Penalty' },
)

export type Penalty = Static<typeof PenaltySchema>

export const ScoringPlaySchema = Type.Object(
  {
    AllowedByTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AssistedByPlayerID1: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AssistedByPlayerID2: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    EmptyNet: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    HomeTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PeriodID: Type.Optional(Type.Integer()),
    PowerPlay: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    ScoredByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ScoredByTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ScoringPlayID: Type.Optional(Type.Integer()),
    Sequence: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ShortHanded: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ScoringPlay' },
)

export type ScoringPlay = Static<typeof ScoringPlaySchema>

export const PeriodSchema = Type.Object(
  {
    AwayScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    HomeScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Penalties: Type.Optional(Type.Array(PenaltySchema)),
    PeriodID: Type.Optional(Type.Integer()),
    ScoringPlays: Type.Optional(Type.Array(ScoringPlaySchema)),
  },
  { ref: 'Period' },
)

export type Period = Static<typeof PeriodSchema>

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
    Attendance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamID: Type.Optional(Type.Integer()),
    AwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Channel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
    IsClosed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    LastPlay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NeutralVenue: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    OverPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OverUnder: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Period: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Periods: Type.Optional(Type.Array(PeriodSchema)),
    PointSpread: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PointSpreadAwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PointSpreadHomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    SeriesInfo: Type.Optional(SeriesSchema),
    StadiumID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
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

export const GoaltenderSchema = Type.Object(
  {
    Confirmed: Type.Optional(Type.Boolean()),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Jersey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Integer()),
  },
  { ref: 'Goaltender' },
)

export type Goaltender = Static<typeof GoaltenderSchema>

export const PlayerSchema = Type.Object(
  {
    BirthCity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthState: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Catches: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DepthChartOrder: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DepthChartPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FanDuelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FanDuelPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyAlarmPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyDraftName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FantasyDraftPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    InjuryBodyPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Jersey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PhotoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerID: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RotoWirePlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RotoworldPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Shoots: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SportRadarPlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
    BenchPenaltyMinutes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Blocks: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    EmptyNetGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FaceoffsLost: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FaceoffsWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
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
    GameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Giveaways: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GlobalGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalOpponentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Goals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoaltendingGoalsAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoaltendingLosses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoaltendingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoaltendingOvertimeLosses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoaltendingSaves: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoaltendingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoaltendingShotsAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoaltendingShutouts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoaltendingWins: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    HatTricks: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Hits: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    HomeOrAway: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryBodyPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsGameOver: Type.Optional(Type.Boolean()),
    Minutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Opponent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpponentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OpponentPositionRank: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OpponentRank: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PenaltyMinutes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlusMinus: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PowerPlayAssists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PowerPlayGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Season: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SeasonType: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Seconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Shifts: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ShootoutGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ShortHandedAssists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ShortHandedGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ShotsOnGoal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Started: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StatID: Type.Optional(Type.Integer()),
    Takeaways: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YahooPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YahooSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'PlayerGameProjection' },
)

export type PlayerGameProjection = Static<typeof PlayerGameProjectionSchema>

export const StartingGoaltendersSchema = Type.Object(
  {
    AwayGoaltender: Type.Optional(GoaltenderSchema),
    AwayTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    HomeGoaltender: Type.Optional(GoaltenderSchema),
    HomeTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'StartingGoaltenders' },
)

export type StartingGoaltenders = Static<typeof StartingGoaltendersSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
