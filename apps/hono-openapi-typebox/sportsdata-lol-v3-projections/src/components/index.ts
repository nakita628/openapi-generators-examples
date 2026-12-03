import { Type, type Static } from 'typebox'

export const GameSchema = Type.Object(
  {
    BestOf: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DrawMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameId: Type.Optional(Type.Integer()),
    Group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsClosed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    PointSpread: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RoundId: Type.Optional(Type.Integer()),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamAId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamAKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamAMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamAName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamAPointSpreadPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamAScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamBId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamBKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamBMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamBName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamBPointSpreadPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamBScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UpdatedUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    VenueId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    VenueType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Week: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Winner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
    VideoGameId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'DfsSlate' },
)

export type DfsSlate = Static<typeof DfsSlateSchema>

export const PlayerGameProjectionSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    CombatPlayerScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Deaths: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DoubleKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GameId: Type.Optional(Type.Integer()),
    Games: Type.Optional(Type.Integer()),
    GoldEarned: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoldSpent: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    InhibitorKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    IsClosed: Type.Optional(Type.Boolean()),
    KillingSpree: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Kills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LargestCriticalStrike: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LargestKillingSpree: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LargestMultiKill: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LongestTimeSpentLiving: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MagicDamageDealt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MagicDamageDealtToChampions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MagicDamageTaken: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MatchName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Matches: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NeutralMinionsKIlled: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    NeutralMinionsKIlledTeamJungle: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    NeutralMinionsKilledEnemyJungle: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ObjectivePlayerScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Opponent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpponentId: Type.Optional(Type.Integer()),
    PentaKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PhysicalDamageDealt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PhysicalDamageDealtToChampions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PhysicalDamageTaken: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerId: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    QuadraKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    SightWardsBoughtInGame: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TenKillsOrAssists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalDamageDealt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalDamageDealtToChampions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalDamageTaken: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalHeal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalMinionsKilled: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalPlayerScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalTimeCrowdControlDealt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TotalUnitsHealed: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TripleKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueDamageDealt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueDamageDealtToChampions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TrueDamageTaken: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TurretKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    UnrealKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    VisionWardsBoughtInGame: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    WardsKilled: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    WardsPlaced: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'PlayerGameProjection' },
)

export type PlayerGameProjection = Static<typeof PlayerGameProjectionSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
