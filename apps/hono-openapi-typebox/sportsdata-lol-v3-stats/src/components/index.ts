import { Type, type Static } from 'typebox'

export const AreaSchema = Type.Object(
  {
    AreaId: Type.Optional(Type.Integer()),
    CountryCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Area' },
)

export type Area = Static<typeof AreaSchema>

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

export const ChampionInfoSchema = Type.Object(
  {
    ChampionId: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ChampionInfo' },
)

export type ChampionInfo = Static<typeof ChampionInfoSchema>

export const MatchBanSchema = Type.Object(
  {
    Champion: Type.Optional(ChampionInfoSchema),
    ChampionId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    MatchId: Type.Optional(Type.Integer()),
    TeamId: Type.Optional(Type.Integer()),
  },
  { ref: 'MatchBan' },
)

export type MatchBan = Static<typeof MatchBanSchema>

export const ItemSchema = Type.Object(
  {
    GoldBase: Type.Optional(Type.Integer()),
    GoldSell: Type.Optional(Type.Integer()),
    GoldTotal: Type.Optional(Type.Integer()),
    ItemId: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Item' },
)

export type Item = Static<typeof ItemSchema>

export const SpellSchema = Type.Object(
  {
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SpellId: Type.Optional(Type.Integer()),
  },
  { ref: 'Spell' },
)

export type Spell = Static<typeof SpellSchema>

export const PlayerMatchSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Champion: Type.Optional(ChampionInfoSchema),
    ChampionId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ChampionLevel: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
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
    Items: Type.Optional(Type.Array(ItemSchema)),
    KillingSpree: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Kills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Lane: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LargestCriticalStrike: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LargestKillingSpree: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LargestMultiKill: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LongestTimeSpentLiving: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MagicDamageDealt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MagicDamageDealtToChampions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MagicDamageTaken: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MatchId: Type.Optional(Type.Integer()),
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
    Role: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SightWardsBoughtInGame: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Spells: Type.Optional(Type.Array(SpellSchema)),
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
  { ref: 'PlayerMatch' },
)

export type PlayerMatch = Static<typeof PlayerMatchSchema>

export const TeamMatchSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    CombatPlayerScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Deaths: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DoubleKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstBaron: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstBlood: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstDragon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstInhibitor: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstRiftHerald: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstTower: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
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
  { ref: 'TeamMatch' },
)

export type TeamMatch = Static<typeof TeamMatchSchema>

export const MatchSchema = Type.Object(
  {
    GameId: Type.Optional(Type.Integer()),
    GameVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MapName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MatchBans: Type.Optional(Type.Array(MatchBanSchema)),
    Number: Type.Optional(Type.Integer()),
    PlayerMatches: Type.Optional(Type.Array(PlayerMatchSchema)),
    TeamMatches: Type.Optional(Type.Array(TeamMatchSchema)),
    WinningTeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Match' },
)

export type Match = Static<typeof MatchSchema>

export const PlayerGameSchema = Type.Object(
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
  { ref: 'PlayerGame' },
)

export type PlayerGame = Static<typeof PlayerGameSchema>

export const TeamGameSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    CombatPlayerScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Deaths: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DoubleKills: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstBaron: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstBlood: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstDragon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstInhibitor: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstRiftHerald: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FirstTower: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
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
  { ref: 'TeamGame' },
)

export type TeamGame = Static<typeof TeamGameSchema>

export const BoxScoreSchema = Type.Object(
  {
    Game: Type.Optional(GameSchema),
    Matches: Type.Optional(Type.Array(MatchSchema)),
    PlayerGames: Type.Optional(Type.Array(PlayerGameSchema)),
    TeamGames: Type.Optional(Type.Array(TeamGameSchema)),
  },
  { ref: 'BoxScore' },
)

export type BoxScore = Static<typeof BoxScoreSchema>

export const ChampionSchema = Type.Object(
  {
    Armor: Type.Optional(Type.Number()),
    ArmorPerLevel: Type.Optional(Type.Number()),
    Attack: Type.Optional(Type.Number()),
    AttackDamage: Type.Optional(Type.Number()),
    AttackDamagePerLevel: Type.Optional(Type.Number()),
    AttackRange: Type.Optional(Type.Number()),
    AttackSpeedOffset: Type.Optional(Type.Number()),
    ChampionId: Type.Optional(Type.Integer()),
    Defense: Type.Optional(Type.Number()),
    Difficulty: Type.Optional(Type.Number()),
    Hp: Type.Optional(Type.Number()),
    HpRegen: Type.Optional(Type.Number()),
    HpRegenPerLevel: Type.Optional(Type.Number()),
    HpUpPerLevel: Type.Optional(Type.Number()),
    Magic: Type.Optional(Type.Number()),
    MoveSpeed: Type.Optional(Type.Number()),
    Mp: Type.Optional(Type.Number()),
    MpRegen: Type.Optional(Type.Number()),
    MpRegenPerLevel: Type.Optional(Type.Number()),
    MpUpPerLevel: Type.Optional(Type.Number()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SpellBlock: Type.Optional(Type.Number()),
    SpellBlockPerLevel: Type.Optional(Type.Number()),
    Title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Champion' },
)

export type Champion = Static<typeof ChampionSchema>

export const RoundSchema = Type.Object(
  {
    CurrentRound: Type.Optional(Type.Boolean()),
    CurrentWeek: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RoundId: Type.Optional(Type.Integer()),
    Season: Type.Optional(Type.Integer()),
    SeasonId: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Round' },
)

export type Round = Static<typeof RoundSchema>

export const SeasonSchema = Type.Object(
  {
    CompetitionId: Type.Optional(Type.Integer()),
    CompetitionName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CurrentSeason: Type.Optional(Type.Boolean()),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Rounds: Type.Optional(Type.Array(RoundSchema)),
    Season: Type.Optional(Type.Integer()),
    SeasonId: Type.Optional(Type.Integer()),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Season' },
)

export type Season = Static<typeof SeasonSchema>

export const CompetitionSchema = Type.Object(
  {
    AreaId: Type.Optional(Type.Integer()),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CompetitionId: Type.Optional(Type.Integer()),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerStatsCoverage: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Seasons: Type.Optional(Type.Array(SeasonSchema)),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Competition' },
)

export type Competition = Static<typeof CompetitionSchema>

export const PlayerSchema = Type.Object(
  {
    BirthCity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthCountry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CommonName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MatchName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nationality: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerId: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Player' },
)

export type Player = Static<typeof PlayerSchema>

export const TeamDetailSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    AreaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Facebook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Founded: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Instagram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Players: Type.Optional(Type.Array(PlayerSchema)),
    PrimaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    QuaternaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SecondaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    TertiaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Twitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YouTube: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TeamDetail' },
)

export type TeamDetail = Static<typeof TeamDetailSchema>

export const CompetitionDetailSchema = Type.Object(
  {
    AreaId: Type.Optional(Type.Integer()),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CompetitionId: Type.Optional(Type.Integer()),
    CurrentSeason: Type.Optional(SeasonSchema),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Games: Type.Optional(Type.Array(GameSchema)),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerStatsCoverage: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Seasons: Type.Optional(Type.Array(SeasonSchema)),
    Teams: Type.Optional(Type.Array(TeamDetailSchema)),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CompetitionDetail' },
)

export type CompetitionDetail = Static<typeof CompetitionDetailSchema>

export const MembershipSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MembershipId: Type.Optional(Type.Integer()),
    PlayerId: Type.Optional(Type.Integer()),
    PlayerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamArea: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    TeamName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Membership' },
)

export type Membership = Static<typeof MembershipSchema>

export const TeamSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    AreaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Facebook: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Founded: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Instagram: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PrimaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    QuaternaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SecondaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    TertiaryColor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Twitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YouTube: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const SeasonTeamSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SeasonId: Type.Optional(Type.Integer()),
    SeasonTeamId: Type.Optional(Type.Integer()),
    Team: Type.Optional(TeamSchema),
    TeamId: Type.Optional(Type.Integer()),
    TeamName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SeasonTeam' },
)

export type SeasonTeam = Static<typeof SeasonTeamSchema>

export const StandingSchema = Type.Object(
  {
    Games: Type.Optional(Type.Integer()),
    Group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Losses: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Order: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Points: Type.Optional(Type.Integer()),
    RoundId: Type.Optional(Type.Integer()),
    ScoreAgainst: Type.Optional(Type.Integer()),
    ScoreDifference: Type.Optional(Type.Integer()),
    ScoreFor: Type.Optional(Type.Integer()),
    StandingId: Type.Optional(Type.Integer()),
    TeamId: Type.Optional(Type.Integer()),
    Wins: Type.Optional(Type.Integer()),
  },
  { ref: 'Standing' },
)

export type Standing = Static<typeof StandingSchema>

export const VenueSchema = Type.Object(
  {
    Address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Capacity: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    City: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GeoLat: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GeoLong: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Open: Type.Optional(Type.Boolean()),
    Opened: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    VenueId: Type.Optional(Type.Integer()),
    Zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Venue' },
)

export type Venue = Static<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
