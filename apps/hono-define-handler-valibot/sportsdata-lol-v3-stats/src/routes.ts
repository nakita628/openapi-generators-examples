import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AreaSchema = v.partial(
  v.object({
    AreaId: v.pipe(v.number(), v.integer()),
    CountryCode: v.nullable(v.string()),
    Name: v.nullable(v.string()),
  }),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const GameSchema = v.partial(
  v.object({
    BestOf: v.nullable(v.string()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DrawMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    GameId: v.pipe(v.number(), v.integer()),
    Group: v.nullable(v.string()),
    IsClosed: v.nullable(v.boolean()),
    PointSpread: v.nullable(v.number()),
    RoundId: v.pipe(v.number(), v.integer()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    Status: v.nullable(v.string()),
    TeamAId: v.nullable(v.pipe(v.number(), v.integer())),
    TeamAKey: v.nullable(v.string()),
    TeamAMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    TeamAName: v.nullable(v.string()),
    TeamAPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    TeamAScore: v.nullable(v.pipe(v.number(), v.integer())),
    TeamBId: v.nullable(v.pipe(v.number(), v.integer())),
    TeamBKey: v.nullable(v.string()),
    TeamBMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    TeamBName: v.nullable(v.string()),
    TeamBPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
    TeamBScore: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
    UpdatedUtc: v.nullable(v.string()),
    VenueId: v.nullable(v.pipe(v.number(), v.integer())),
    VenueType: v.nullable(v.string()),
    Week: v.nullable(v.pipe(v.number(), v.integer())),
    Winner: v.nullable(v.string()),
  }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const ChampionInfoSchema = v.partial(
  v.object({
    ChampionId: v.pipe(v.number(), v.integer()),
    Name: v.nullable(v.string()),
    Title: v.nullable(v.string()),
  }),
)

export type ChampionInfo = v.InferOutput<typeof ChampionInfoSchema>

export const MatchBanSchema = v.partial(
  v.object({
    Champion: ChampionInfoSchema,
    ChampionId: v.nullable(v.pipe(v.number(), v.integer())),
    MatchId: v.pipe(v.number(), v.integer()),
    TeamId: v.pipe(v.number(), v.integer()),
  }),
)

export type MatchBan = v.InferOutput<typeof MatchBanSchema>

export const ItemSchema = v.partial(
  v.object({
    GoldBase: v.pipe(v.number(), v.integer()),
    GoldSell: v.pipe(v.number(), v.integer()),
    GoldTotal: v.pipe(v.number(), v.integer()),
    ItemId: v.pipe(v.number(), v.integer()),
    Name: v.nullable(v.string()),
  }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const SpellSchema = v.partial(
  v.object({ Name: v.nullable(v.string()), SpellId: v.pipe(v.number(), v.integer()) }),
)

export type Spell = v.InferOutput<typeof SpellSchema>

export const PlayerMatchSchema = v.partial(
  v.object({
    Assists: v.nullable(v.number()),
    Champion: ChampionInfoSchema,
    ChampionId: v.nullable(v.pipe(v.number(), v.integer())),
    ChampionLevel: v.nullable(v.pipe(v.number(), v.integer())),
    CombatPlayerScore: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    Deaths: v.nullable(v.number()),
    DoubleKills: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    GameId: v.pipe(v.number(), v.integer()),
    Games: v.pipe(v.number(), v.integer()),
    GoldEarned: v.nullable(v.number()),
    GoldSpent: v.nullable(v.number()),
    InhibitorKills: v.nullable(v.number()),
    IsClosed: v.boolean(),
    Items: v.array(ItemSchema),
    KillingSpree: v.nullable(v.number()),
    Kills: v.nullable(v.number()),
    Lane: v.nullable(v.string()),
    LargestCriticalStrike: v.nullable(v.number()),
    LargestKillingSpree: v.nullable(v.number()),
    LargestMultiKill: v.nullable(v.number()),
    LongestTimeSpentLiving: v.nullable(v.number()),
    MagicDamageDealt: v.nullable(v.number()),
    MagicDamageDealtToChampions: v.nullable(v.number()),
    MagicDamageTaken: v.nullable(v.number()),
    MatchId: v.pipe(v.number(), v.integer()),
    MatchName: v.nullable(v.string()),
    Matches: v.pipe(v.number(), v.integer()),
    Name: v.nullable(v.string()),
    NeutralMinionsKIlled: v.nullable(v.number()),
    NeutralMinionsKIlledTeamJungle: v.nullable(v.number()),
    NeutralMinionsKilledEnemyJungle: v.nullable(v.number()),
    ObjectivePlayerScore: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentId: v.pipe(v.number(), v.integer()),
    PentaKills: v.nullable(v.number()),
    PhysicalDamageDealt: v.nullable(v.number()),
    PhysicalDamageDealtToChampions: v.nullable(v.number()),
    PhysicalDamageTaken: v.nullable(v.number()),
    PlayerId: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    QuadraKills: v.nullable(v.number()),
    Role: v.nullable(v.string()),
    SightWardsBoughtInGame: v.nullable(v.number()),
    Spells: v.array(SpellSchema),
    Team: v.nullable(v.string()),
    TeamId: v.nullable(v.pipe(v.number(), v.integer())),
    TenKillsOrAssists: v.nullable(v.number()),
    TotalDamageDealt: v.nullable(v.number()),
    TotalDamageDealtToChampions: v.nullable(v.number()),
    TotalDamageTaken: v.nullable(v.number()),
    TotalHeal: v.nullable(v.number()),
    TotalMinionsKilled: v.nullable(v.number()),
    TotalPlayerScore: v.nullable(v.number()),
    TotalTimeCrowdControlDealt: v.nullable(v.number()),
    TotalUnitsHealed: v.nullable(v.number()),
    TripleKills: v.nullable(v.number()),
    TrueDamageDealt: v.nullable(v.number()),
    TrueDamageDealtToChampions: v.nullable(v.number()),
    TrueDamageTaken: v.nullable(v.number()),
    TurretKills: v.nullable(v.number()),
    UnrealKills: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    VisionWardsBoughtInGame: v.nullable(v.number()),
    WardsKilled: v.nullable(v.number()),
    WardsPlaced: v.nullable(v.number()),
  }),
)

export type PlayerMatch = v.InferOutput<typeof PlayerMatchSchema>

export const TeamMatchSchema = v.partial(
  v.object({
    Assists: v.nullable(v.number()),
    CombatPlayerScore: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    Deaths: v.nullable(v.number()),
    DoubleKills: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FirstBaron: v.nullable(v.number()),
    FirstBlood: v.nullable(v.number()),
    FirstDragon: v.nullable(v.number()),
    FirstInhibitor: v.nullable(v.number()),
    FirstRiftHerald: v.nullable(v.number()),
    FirstTower: v.nullable(v.number()),
    GameId: v.pipe(v.number(), v.integer()),
    Games: v.pipe(v.number(), v.integer()),
    GoldEarned: v.nullable(v.number()),
    GoldSpent: v.nullable(v.number()),
    InhibitorKills: v.nullable(v.number()),
    IsClosed: v.boolean(),
    KillingSpree: v.nullable(v.number()),
    Kills: v.nullable(v.number()),
    LargestCriticalStrike: v.nullable(v.number()),
    LargestKillingSpree: v.nullable(v.number()),
    LargestMultiKill: v.nullable(v.number()),
    LongestTimeSpentLiving: v.nullable(v.number()),
    MagicDamageDealt: v.nullable(v.number()),
    MagicDamageDealtToChampions: v.nullable(v.number()),
    MagicDamageTaken: v.nullable(v.number()),
    MatchName: v.nullable(v.string()),
    Matches: v.pipe(v.number(), v.integer()),
    Name: v.nullable(v.string()),
    NeutralMinionsKIlled: v.nullable(v.number()),
    NeutralMinionsKIlledTeamJungle: v.nullable(v.number()),
    NeutralMinionsKilledEnemyJungle: v.nullable(v.number()),
    ObjectivePlayerScore: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentId: v.pipe(v.number(), v.integer()),
    PentaKills: v.nullable(v.number()),
    PhysicalDamageDealt: v.nullable(v.number()),
    PhysicalDamageDealtToChampions: v.nullable(v.number()),
    PhysicalDamageTaken: v.nullable(v.number()),
    PlayerId: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    QuadraKills: v.nullable(v.number()),
    SightWardsBoughtInGame: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamId: v.nullable(v.pipe(v.number(), v.integer())),
    TenKillsOrAssists: v.nullable(v.number()),
    TotalDamageDealt: v.nullable(v.number()),
    TotalDamageDealtToChampions: v.nullable(v.number()),
    TotalDamageTaken: v.nullable(v.number()),
    TotalHeal: v.nullable(v.number()),
    TotalMinionsKilled: v.nullable(v.number()),
    TotalPlayerScore: v.nullable(v.number()),
    TotalTimeCrowdControlDealt: v.nullable(v.number()),
    TotalUnitsHealed: v.nullable(v.number()),
    TripleKills: v.nullable(v.number()),
    TrueDamageDealt: v.nullable(v.number()),
    TrueDamageDealtToChampions: v.nullable(v.number()),
    TrueDamageTaken: v.nullable(v.number()),
    TurretKills: v.nullable(v.number()),
    UnrealKills: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    VisionWardsBoughtInGame: v.nullable(v.number()),
    WardsKilled: v.nullable(v.number()),
    WardsPlaced: v.nullable(v.number()),
  }),
)

export type TeamMatch = v.InferOutput<typeof TeamMatchSchema>

export const MatchSchema = v.partial(
  v.object({
    GameId: v.pipe(v.number(), v.integer()),
    GameVersion: v.nullable(v.string()),
    MapName: v.nullable(v.string()),
    MatchBans: v.array(MatchBanSchema),
    Number: v.pipe(v.number(), v.integer()),
    PlayerMatches: v.array(PlayerMatchSchema),
    TeamMatches: v.array(TeamMatchSchema),
    WinningTeamId: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Match = v.InferOutput<typeof MatchSchema>

export const PlayerGameSchema = v.partial(
  v.object({
    Assists: v.nullable(v.number()),
    CombatPlayerScore: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    Deaths: v.nullable(v.number()),
    DoubleKills: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    GameId: v.pipe(v.number(), v.integer()),
    Games: v.pipe(v.number(), v.integer()),
    GoldEarned: v.nullable(v.number()),
    GoldSpent: v.nullable(v.number()),
    InhibitorKills: v.nullable(v.number()),
    IsClosed: v.boolean(),
    KillingSpree: v.nullable(v.number()),
    Kills: v.nullable(v.number()),
    LargestCriticalStrike: v.nullable(v.number()),
    LargestKillingSpree: v.nullable(v.number()),
    LargestMultiKill: v.nullable(v.number()),
    LongestTimeSpentLiving: v.nullable(v.number()),
    MagicDamageDealt: v.nullable(v.number()),
    MagicDamageDealtToChampions: v.nullable(v.number()),
    MagicDamageTaken: v.nullable(v.number()),
    MatchName: v.nullable(v.string()),
    Matches: v.pipe(v.number(), v.integer()),
    Name: v.nullable(v.string()),
    NeutralMinionsKIlled: v.nullable(v.number()),
    NeutralMinionsKIlledTeamJungle: v.nullable(v.number()),
    NeutralMinionsKilledEnemyJungle: v.nullable(v.number()),
    ObjectivePlayerScore: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentId: v.pipe(v.number(), v.integer()),
    PentaKills: v.nullable(v.number()),
    PhysicalDamageDealt: v.nullable(v.number()),
    PhysicalDamageDealtToChampions: v.nullable(v.number()),
    PhysicalDamageTaken: v.nullable(v.number()),
    PlayerId: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    QuadraKills: v.nullable(v.number()),
    SightWardsBoughtInGame: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamId: v.nullable(v.pipe(v.number(), v.integer())),
    TenKillsOrAssists: v.nullable(v.number()),
    TotalDamageDealt: v.nullable(v.number()),
    TotalDamageDealtToChampions: v.nullable(v.number()),
    TotalDamageTaken: v.nullable(v.number()),
    TotalHeal: v.nullable(v.number()),
    TotalMinionsKilled: v.nullable(v.number()),
    TotalPlayerScore: v.nullable(v.number()),
    TotalTimeCrowdControlDealt: v.nullable(v.number()),
    TotalUnitsHealed: v.nullable(v.number()),
    TripleKills: v.nullable(v.number()),
    TrueDamageDealt: v.nullable(v.number()),
    TrueDamageDealtToChampions: v.nullable(v.number()),
    TrueDamageTaken: v.nullable(v.number()),
    TurretKills: v.nullable(v.number()),
    UnrealKills: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    VisionWardsBoughtInGame: v.nullable(v.number()),
    WardsKilled: v.nullable(v.number()),
    WardsPlaced: v.nullable(v.number()),
  }),
)

export type PlayerGame = v.InferOutput<typeof PlayerGameSchema>

export const TeamGameSchema = v.partial(
  v.object({
    Assists: v.nullable(v.number()),
    CombatPlayerScore: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    Deaths: v.nullable(v.number()),
    DoubleKills: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FirstBaron: v.nullable(v.number()),
    FirstBlood: v.nullable(v.number()),
    FirstDragon: v.nullable(v.number()),
    FirstInhibitor: v.nullable(v.number()),
    FirstRiftHerald: v.nullable(v.number()),
    FirstTower: v.nullable(v.number()),
    GameId: v.pipe(v.number(), v.integer()),
    Games: v.pipe(v.number(), v.integer()),
    GoldEarned: v.nullable(v.number()),
    GoldSpent: v.nullable(v.number()),
    InhibitorKills: v.nullable(v.number()),
    IsClosed: v.boolean(),
    KillingSpree: v.nullable(v.number()),
    Kills: v.nullable(v.number()),
    LargestCriticalStrike: v.nullable(v.number()),
    LargestKillingSpree: v.nullable(v.number()),
    LargestMultiKill: v.nullable(v.number()),
    LongestTimeSpentLiving: v.nullable(v.number()),
    MagicDamageDealt: v.nullable(v.number()),
    MagicDamageDealtToChampions: v.nullable(v.number()),
    MagicDamageTaken: v.nullable(v.number()),
    MatchName: v.nullable(v.string()),
    Matches: v.pipe(v.number(), v.integer()),
    Name: v.nullable(v.string()),
    NeutralMinionsKIlled: v.nullable(v.number()),
    NeutralMinionsKIlledTeamJungle: v.nullable(v.number()),
    NeutralMinionsKilledEnemyJungle: v.nullable(v.number()),
    ObjectivePlayerScore: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentId: v.pipe(v.number(), v.integer()),
    PentaKills: v.nullable(v.number()),
    PhysicalDamageDealt: v.nullable(v.number()),
    PhysicalDamageDealtToChampions: v.nullable(v.number()),
    PhysicalDamageTaken: v.nullable(v.number()),
    PlayerId: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    QuadraKills: v.nullable(v.number()),
    SightWardsBoughtInGame: v.nullable(v.number()),
    Team: v.nullable(v.string()),
    TeamId: v.nullable(v.pipe(v.number(), v.integer())),
    TenKillsOrAssists: v.nullable(v.number()),
    TotalDamageDealt: v.nullable(v.number()),
    TotalDamageDealtToChampions: v.nullable(v.number()),
    TotalDamageTaken: v.nullable(v.number()),
    TotalHeal: v.nullable(v.number()),
    TotalMinionsKilled: v.nullable(v.number()),
    TotalPlayerScore: v.nullable(v.number()),
    TotalTimeCrowdControlDealt: v.nullable(v.number()),
    TotalUnitsHealed: v.nullable(v.number()),
    TripleKills: v.nullable(v.number()),
    TrueDamageDealt: v.nullable(v.number()),
    TrueDamageDealtToChampions: v.nullable(v.number()),
    TrueDamageTaken: v.nullable(v.number()),
    TurretKills: v.nullable(v.number()),
    UnrealKills: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    VisionWardsBoughtInGame: v.nullable(v.number()),
    WardsKilled: v.nullable(v.number()),
    WardsPlaced: v.nullable(v.number()),
  }),
)

export type TeamGame = v.InferOutput<typeof TeamGameSchema>

export const BoxScoreSchema = v.partial(
  v.object({
    Game: GameSchema,
    Matches: v.array(MatchSchema),
    PlayerGames: v.array(PlayerGameSchema),
    TeamGames: v.array(TeamGameSchema),
  }),
)

export type BoxScore = v.InferOutput<typeof BoxScoreSchema>

export const ChampionSchema = v.partial(
  v.object({
    Armor: v.number(),
    ArmorPerLevel: v.number(),
    Attack: v.number(),
    AttackDamage: v.number(),
    AttackDamagePerLevel: v.number(),
    AttackRange: v.number(),
    AttackSpeedOffset: v.number(),
    ChampionId: v.pipe(v.number(), v.integer()),
    Defense: v.number(),
    Difficulty: v.number(),
    Hp: v.number(),
    HpRegen: v.number(),
    HpRegenPerLevel: v.number(),
    HpUpPerLevel: v.number(),
    Magic: v.number(),
    MoveSpeed: v.number(),
    Mp: v.number(),
    MpRegen: v.number(),
    MpRegenPerLevel: v.number(),
    MpUpPerLevel: v.number(),
    Name: v.nullable(v.string()),
    SpellBlock: v.number(),
    SpellBlockPerLevel: v.number(),
    Title: v.nullable(v.string()),
  }),
)

export type Champion = v.InferOutput<typeof ChampionSchema>

export const RoundSchema = v.partial(
  v.object({
    CurrentRound: v.boolean(),
    CurrentWeek: v.nullable(v.pipe(v.number(), v.integer())),
    EndDate: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    RoundId: v.pipe(v.number(), v.integer()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonId: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    StartDate: v.nullable(v.string()),
    Type: v.nullable(v.string()),
  }),
)

export type Round = v.InferOutput<typeof RoundSchema>

export const SeasonSchema = v.partial(
  v.object({
    CompetitionId: v.pipe(v.number(), v.integer()),
    CompetitionName: v.nullable(v.string()),
    CurrentSeason: v.boolean(),
    EndDate: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    Rounds: v.array(RoundSchema),
    Season: v.pipe(v.number(), v.integer()),
    SeasonId: v.pipe(v.number(), v.integer()),
    StartDate: v.nullable(v.string()),
  }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const CompetitionSchema = v.partial(
  v.object({
    AreaId: v.pipe(v.number(), v.integer()),
    AreaName: v.nullable(v.string()),
    CompetitionId: v.pipe(v.number(), v.integer()),
    Format: v.nullable(v.string()),
    Gender: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    PlayerStatsCoverage: v.nullable(v.boolean()),
    Seasons: v.array(SeasonSchema),
    Type: v.nullable(v.string()),
  }),
)

export type Competition = v.InferOutput<typeof CompetitionSchema>

export const PlayerSchema = v.partial(
  v.object({
    BirthCity: v.nullable(v.string()),
    BirthCountry: v.nullable(v.string()),
    BirthDate: v.nullable(v.string()),
    CommonName: v.nullable(v.string()),
    FirstName: v.nullable(v.string()),
    Gender: v.nullable(v.string()),
    LastName: v.nullable(v.string()),
    MatchName: v.nullable(v.string()),
    Nationality: v.nullable(v.string()),
    PlayerId: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
  }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const TeamDetailSchema = v.partial(
  v.object({
    Active: v.boolean(),
    AreaId: v.nullable(v.pipe(v.number(), v.integer())),
    AreaName: v.nullable(v.string()),
    Email: v.nullable(v.string()),
    Facebook: v.nullable(v.string()),
    Founded: v.nullable(v.pipe(v.number(), v.integer())),
    Gender: v.nullable(v.string()),
    Instagram: v.nullable(v.string()),
    Key: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    Players: v.array(PlayerSchema),
    PrimaryColor: v.nullable(v.string()),
    QuaternaryColor: v.nullable(v.string()),
    SecondaryColor: v.nullable(v.string()),
    ShortName: v.nullable(v.string()),
    TeamId: v.pipe(v.number(), v.integer()),
    TertiaryColor: v.nullable(v.string()),
    Twitter: v.nullable(v.string()),
    Type: v.nullable(v.string()),
    Website: v.nullable(v.string()),
    YouTube: v.nullable(v.string()),
  }),
)

export type TeamDetail = v.InferOutput<typeof TeamDetailSchema>

export const CompetitionDetailSchema = v.partial(
  v.object({
    AreaId: v.pipe(v.number(), v.integer()),
    AreaName: v.nullable(v.string()),
    CompetitionId: v.pipe(v.number(), v.integer()),
    CurrentSeason: SeasonSchema,
    Format: v.nullable(v.string()),
    Games: v.array(GameSchema),
    Gender: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    PlayerStatsCoverage: v.nullable(v.boolean()),
    Seasons: v.array(SeasonSchema),
    Teams: v.array(TeamDetailSchema),
    Type: v.nullable(v.string()),
  }),
)

export type CompetitionDetail = v.InferOutput<typeof CompetitionDetailSchema>

export const MembershipSchema = v.partial(
  v.object({
    Active: v.boolean(),
    EndDate: v.nullable(v.string()),
    MembershipId: v.pipe(v.number(), v.integer()),
    PlayerId: v.pipe(v.number(), v.integer()),
    PlayerName: v.nullable(v.string()),
    StartDate: v.nullable(v.string()),
    TeamArea: v.nullable(v.string()),
    TeamId: v.pipe(v.number(), v.integer()),
    TeamName: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
  }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const TeamSchema = v.partial(
  v.object({
    Active: v.boolean(),
    AreaId: v.nullable(v.pipe(v.number(), v.integer())),
    AreaName: v.nullable(v.string()),
    Email: v.nullable(v.string()),
    Facebook: v.nullable(v.string()),
    Founded: v.nullable(v.pipe(v.number(), v.integer())),
    Gender: v.nullable(v.string()),
    Instagram: v.nullable(v.string()),
    Key: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    PrimaryColor: v.nullable(v.string()),
    QuaternaryColor: v.nullable(v.string()),
    SecondaryColor: v.nullable(v.string()),
    ShortName: v.nullable(v.string()),
    TeamId: v.pipe(v.number(), v.integer()),
    TertiaryColor: v.nullable(v.string()),
    Twitter: v.nullable(v.string()),
    Type: v.nullable(v.string()),
    Website: v.nullable(v.string()),
    YouTube: v.nullable(v.string()),
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const SeasonTeamSchema = v.partial(
  v.object({
    Active: v.boolean(),
    Gender: v.nullable(v.string()),
    SeasonId: v.pipe(v.number(), v.integer()),
    SeasonTeamId: v.pipe(v.number(), v.integer()),
    Team: TeamSchema,
    TeamId: v.pipe(v.number(), v.integer()),
    TeamName: v.nullable(v.string()),
    Type: v.nullable(v.string()),
  }),
)

export type SeasonTeam = v.InferOutput<typeof SeasonTeamSchema>

export const StandingSchema = v.partial(
  v.object({
    Games: v.pipe(v.number(), v.integer()),
    Group: v.nullable(v.string()),
    Losses: v.pipe(v.number(), v.integer()),
    Name: v.nullable(v.string()),
    Order: v.nullable(v.pipe(v.number(), v.integer())),
    Points: v.pipe(v.number(), v.integer()),
    RoundId: v.pipe(v.number(), v.integer()),
    ScoreAgainst: v.pipe(v.number(), v.integer()),
    ScoreDifference: v.pipe(v.number(), v.integer()),
    ScoreFor: v.pipe(v.number(), v.integer()),
    StandingId: v.pipe(v.number(), v.integer()),
    TeamId: v.pipe(v.number(), v.integer()),
    Wins: v.pipe(v.number(), v.integer()),
  }),
)

export type Standing = v.InferOutput<typeof StandingSchema>

export const VenueSchema = v.partial(
  v.object({
    Address: v.nullable(v.string()),
    Capacity: v.nullable(v.pipe(v.number(), v.integer())),
    City: v.nullable(v.string()),
    Country: v.nullable(v.string()),
    GeoLat: v.nullable(v.number()),
    GeoLong: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    Nickname1: v.nullable(v.string()),
    Nickname2: v.nullable(v.string()),
    Open: v.boolean(),
    Opened: v.nullable(v.pipe(v.number(), v.integer())),
    VenueId: v.pipe(v.number(), v.integer()),
    Zip: v.nullable(v.string()),
  }),
)

export type Venue = v.InferOutput<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatActiveMembershipsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(MembershipSchema),
})

export const getFormatAreasHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(AreaSchema),
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), gameid: v.string() }),
  response: v.array(BoxScoreSchema),
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
  response: v.array(BoxScoreSchema),
})

export const getFormatChampionsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(ChampionSchema),
})

export const getFormatCompetitionDetailsCompetitionidHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['xml', 'json']), 'xml'),
    competitionid: v.string(),
  }),
  response: CompetitionDetailSchema,
})

export const getFormatCompetitionsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(CompetitionSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatHistoricalMembershipsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(MembershipSchema),
})

export const getFormatHistoricalMembershipsByTeamTeamidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }),
  response: v.array(MembershipSchema),
})

export const getFormatItemsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(ItemSchema),
})

export const getFormatMembershipsByTeamTeamidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }),
  response: v.array(MembershipSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), playerid: v.string() }),
  response: PlayerSchema,
})

export const getFormatPlayersHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(PlayerSchema),
})

export const getFormatPlayersByTeamTeamidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), teamid: v.string() }),
  response: v.array(PlayerSchema),
})

export const getFormatScheduleRoundidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatSeasonTeamsSeasonidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), seasonid: v.string() }),
  response: v.array(SeasonTeamSchema),
})

export const getFormatSpellsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(SpellSchema),
})

export const getFormatStandingsRoundidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), roundid: v.string() }),
  response: v.array(StandingSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(TeamSchema),
})

export const getFormatVenuesHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(VenueSchema),
})
