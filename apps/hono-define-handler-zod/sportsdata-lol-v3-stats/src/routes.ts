import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AreaSchema = z.object({
  AreaId: z.int().exactOptional(),
  CountryCode: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
})

export type Area = z.infer<typeof AreaSchema>

export const GameSchema = z.object({
  BestOf: z.string().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DrawMoneyLine: z.int().nullable().exactOptional(),
  GameId: z.int().exactOptional(),
  Group: z.string().nullable().exactOptional(),
  IsClosed: z.boolean().nullable().exactOptional(),
  PointSpread: z.number().nullable().exactOptional(),
  RoundId: z.int().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  Status: z.string().nullable().exactOptional(),
  TeamAId: z.int().nullable().exactOptional(),
  TeamAKey: z.string().nullable().exactOptional(),
  TeamAMoneyLine: z.int().nullable().exactOptional(),
  TeamAName: z.string().nullable().exactOptional(),
  TeamAPointSpreadPayout: z.int().nullable().exactOptional(),
  TeamAScore: z.int().nullable().exactOptional(),
  TeamBId: z.int().nullable().exactOptional(),
  TeamBKey: z.string().nullable().exactOptional(),
  TeamBMoneyLine: z.int().nullable().exactOptional(),
  TeamBName: z.string().nullable().exactOptional(),
  TeamBPointSpreadPayout: z.int().nullable().exactOptional(),
  TeamBScore: z.int().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  UpdatedUtc: z.string().nullable().exactOptional(),
  VenueId: z.int().nullable().exactOptional(),
  VenueType: z.string().nullable().exactOptional(),
  Week: z.int().nullable().exactOptional(),
  Winner: z.string().nullable().exactOptional(),
})

export type Game = z.infer<typeof GameSchema>

export const ChampionInfoSchema = z.object({
  ChampionId: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Title: z.string().nullable().exactOptional(),
})

export type ChampionInfo = z.infer<typeof ChampionInfoSchema>

export const MatchBanSchema = z.object({
  Champion: ChampionInfoSchema.exactOptional(),
  ChampionId: z.int().nullable().exactOptional(),
  MatchId: z.int().exactOptional(),
  TeamId: z.int().exactOptional(),
})

export type MatchBan = z.infer<typeof MatchBanSchema>

export const ItemSchema = z.object({
  GoldBase: z.int().exactOptional(),
  GoldSell: z.int().exactOptional(),
  GoldTotal: z.int().exactOptional(),
  ItemId: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
})

export type Item = z.infer<typeof ItemSchema>

export const SpellSchema = z.object({
  Name: z.string().nullable().exactOptional(),
  SpellId: z.int().exactOptional(),
})

export type Spell = z.infer<typeof SpellSchema>

export const PlayerMatchSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  Champion: ChampionInfoSchema.exactOptional(),
  ChampionId: z.int().nullable().exactOptional(),
  ChampionLevel: z.int().nullable().exactOptional(),
  CombatPlayerScore: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  Deaths: z.number().nullable().exactOptional(),
  DoubleKills: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  GameId: z.int().exactOptional(),
  Games: z.int().exactOptional(),
  GoldEarned: z.number().nullable().exactOptional(),
  GoldSpent: z.number().nullable().exactOptional(),
  InhibitorKills: z.number().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  Items: z.array(ItemSchema).exactOptional(),
  KillingSpree: z.number().nullable().exactOptional(),
  Kills: z.number().nullable().exactOptional(),
  Lane: z.string().nullable().exactOptional(),
  LargestCriticalStrike: z.number().nullable().exactOptional(),
  LargestKillingSpree: z.number().nullable().exactOptional(),
  LargestMultiKill: z.number().nullable().exactOptional(),
  LongestTimeSpentLiving: z.number().nullable().exactOptional(),
  MagicDamageDealt: z.number().nullable().exactOptional(),
  MagicDamageDealtToChampions: z.number().nullable().exactOptional(),
  MagicDamageTaken: z.number().nullable().exactOptional(),
  MatchId: z.int().exactOptional(),
  MatchName: z.string().nullable().exactOptional(),
  Matches: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  NeutralMinionsKIlled: z.number().nullable().exactOptional(),
  NeutralMinionsKIlledTeamJungle: z.number().nullable().exactOptional(),
  NeutralMinionsKilledEnemyJungle: z.number().nullable().exactOptional(),
  ObjectivePlayerScore: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentId: z.int().exactOptional(),
  PentaKills: z.number().nullable().exactOptional(),
  PhysicalDamageDealt: z.number().nullable().exactOptional(),
  PhysicalDamageDealtToChampions: z.number().nullable().exactOptional(),
  PhysicalDamageTaken: z.number().nullable().exactOptional(),
  PlayerId: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  QuadraKills: z.number().nullable().exactOptional(),
  Role: z.string().nullable().exactOptional(),
  SightWardsBoughtInGame: z.number().nullable().exactOptional(),
  Spells: z.array(SpellSchema).exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamId: z.int().nullable().exactOptional(),
  TenKillsOrAssists: z.number().nullable().exactOptional(),
  TotalDamageDealt: z.number().nullable().exactOptional(),
  TotalDamageDealtToChampions: z.number().nullable().exactOptional(),
  TotalDamageTaken: z.number().nullable().exactOptional(),
  TotalHeal: z.number().nullable().exactOptional(),
  TotalMinionsKilled: z.number().nullable().exactOptional(),
  TotalPlayerScore: z.number().nullable().exactOptional(),
  TotalTimeCrowdControlDealt: z.number().nullable().exactOptional(),
  TotalUnitsHealed: z.number().nullable().exactOptional(),
  TripleKills: z.number().nullable().exactOptional(),
  TrueDamageDealt: z.number().nullable().exactOptional(),
  TrueDamageDealtToChampions: z.number().nullable().exactOptional(),
  TrueDamageTaken: z.number().nullable().exactOptional(),
  TurretKills: z.number().nullable().exactOptional(),
  UnrealKills: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  VisionWardsBoughtInGame: z.number().nullable().exactOptional(),
  WardsKilled: z.number().nullable().exactOptional(),
  WardsPlaced: z.number().nullable().exactOptional(),
})

export type PlayerMatch = z.infer<typeof PlayerMatchSchema>

export const TeamMatchSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  CombatPlayerScore: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  Deaths: z.number().nullable().exactOptional(),
  DoubleKills: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FirstBaron: z.number().nullable().exactOptional(),
  FirstBlood: z.number().nullable().exactOptional(),
  FirstDragon: z.number().nullable().exactOptional(),
  FirstInhibitor: z.number().nullable().exactOptional(),
  FirstRiftHerald: z.number().nullable().exactOptional(),
  FirstTower: z.number().nullable().exactOptional(),
  GameId: z.int().exactOptional(),
  Games: z.int().exactOptional(),
  GoldEarned: z.number().nullable().exactOptional(),
  GoldSpent: z.number().nullable().exactOptional(),
  InhibitorKills: z.number().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  KillingSpree: z.number().nullable().exactOptional(),
  Kills: z.number().nullable().exactOptional(),
  LargestCriticalStrike: z.number().nullable().exactOptional(),
  LargestKillingSpree: z.number().nullable().exactOptional(),
  LargestMultiKill: z.number().nullable().exactOptional(),
  LongestTimeSpentLiving: z.number().nullable().exactOptional(),
  MagicDamageDealt: z.number().nullable().exactOptional(),
  MagicDamageDealtToChampions: z.number().nullable().exactOptional(),
  MagicDamageTaken: z.number().nullable().exactOptional(),
  MatchName: z.string().nullable().exactOptional(),
  Matches: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  NeutralMinionsKIlled: z.number().nullable().exactOptional(),
  NeutralMinionsKIlledTeamJungle: z.number().nullable().exactOptional(),
  NeutralMinionsKilledEnemyJungle: z.number().nullable().exactOptional(),
  ObjectivePlayerScore: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentId: z.int().exactOptional(),
  PentaKills: z.number().nullable().exactOptional(),
  PhysicalDamageDealt: z.number().nullable().exactOptional(),
  PhysicalDamageDealtToChampions: z.number().nullable().exactOptional(),
  PhysicalDamageTaken: z.number().nullable().exactOptional(),
  PlayerId: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  QuadraKills: z.number().nullable().exactOptional(),
  SightWardsBoughtInGame: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamId: z.int().nullable().exactOptional(),
  TenKillsOrAssists: z.number().nullable().exactOptional(),
  TotalDamageDealt: z.number().nullable().exactOptional(),
  TotalDamageDealtToChampions: z.number().nullable().exactOptional(),
  TotalDamageTaken: z.number().nullable().exactOptional(),
  TotalHeal: z.number().nullable().exactOptional(),
  TotalMinionsKilled: z.number().nullable().exactOptional(),
  TotalPlayerScore: z.number().nullable().exactOptional(),
  TotalTimeCrowdControlDealt: z.number().nullable().exactOptional(),
  TotalUnitsHealed: z.number().nullable().exactOptional(),
  TripleKills: z.number().nullable().exactOptional(),
  TrueDamageDealt: z.number().nullable().exactOptional(),
  TrueDamageDealtToChampions: z.number().nullable().exactOptional(),
  TrueDamageTaken: z.number().nullable().exactOptional(),
  TurretKills: z.number().nullable().exactOptional(),
  UnrealKills: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  VisionWardsBoughtInGame: z.number().nullable().exactOptional(),
  WardsKilled: z.number().nullable().exactOptional(),
  WardsPlaced: z.number().nullable().exactOptional(),
})

export type TeamMatch = z.infer<typeof TeamMatchSchema>

export const MatchSchema = z.object({
  GameId: z.int().exactOptional(),
  GameVersion: z.string().nullable().exactOptional(),
  MapName: z.string().nullable().exactOptional(),
  MatchBans: z.array(MatchBanSchema).exactOptional(),
  Number: z.int().exactOptional(),
  PlayerMatches: z.array(PlayerMatchSchema).exactOptional(),
  TeamMatches: z.array(TeamMatchSchema).exactOptional(),
  WinningTeamId: z.int().nullable().exactOptional(),
})

export type Match = z.infer<typeof MatchSchema>

export const PlayerGameSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  CombatPlayerScore: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  Deaths: z.number().nullable().exactOptional(),
  DoubleKills: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  GameId: z.int().exactOptional(),
  Games: z.int().exactOptional(),
  GoldEarned: z.number().nullable().exactOptional(),
  GoldSpent: z.number().nullable().exactOptional(),
  InhibitorKills: z.number().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  KillingSpree: z.number().nullable().exactOptional(),
  Kills: z.number().nullable().exactOptional(),
  LargestCriticalStrike: z.number().nullable().exactOptional(),
  LargestKillingSpree: z.number().nullable().exactOptional(),
  LargestMultiKill: z.number().nullable().exactOptional(),
  LongestTimeSpentLiving: z.number().nullable().exactOptional(),
  MagicDamageDealt: z.number().nullable().exactOptional(),
  MagicDamageDealtToChampions: z.number().nullable().exactOptional(),
  MagicDamageTaken: z.number().nullable().exactOptional(),
  MatchName: z.string().nullable().exactOptional(),
  Matches: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  NeutralMinionsKIlled: z.number().nullable().exactOptional(),
  NeutralMinionsKIlledTeamJungle: z.number().nullable().exactOptional(),
  NeutralMinionsKilledEnemyJungle: z.number().nullable().exactOptional(),
  ObjectivePlayerScore: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentId: z.int().exactOptional(),
  PentaKills: z.number().nullable().exactOptional(),
  PhysicalDamageDealt: z.number().nullable().exactOptional(),
  PhysicalDamageDealtToChampions: z.number().nullable().exactOptional(),
  PhysicalDamageTaken: z.number().nullable().exactOptional(),
  PlayerId: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  QuadraKills: z.number().nullable().exactOptional(),
  SightWardsBoughtInGame: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamId: z.int().nullable().exactOptional(),
  TenKillsOrAssists: z.number().nullable().exactOptional(),
  TotalDamageDealt: z.number().nullable().exactOptional(),
  TotalDamageDealtToChampions: z.number().nullable().exactOptional(),
  TotalDamageTaken: z.number().nullable().exactOptional(),
  TotalHeal: z.number().nullable().exactOptional(),
  TotalMinionsKilled: z.number().nullable().exactOptional(),
  TotalPlayerScore: z.number().nullable().exactOptional(),
  TotalTimeCrowdControlDealt: z.number().nullable().exactOptional(),
  TotalUnitsHealed: z.number().nullable().exactOptional(),
  TripleKills: z.number().nullable().exactOptional(),
  TrueDamageDealt: z.number().nullable().exactOptional(),
  TrueDamageDealtToChampions: z.number().nullable().exactOptional(),
  TrueDamageTaken: z.number().nullable().exactOptional(),
  TurretKills: z.number().nullable().exactOptional(),
  UnrealKills: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  VisionWardsBoughtInGame: z.number().nullable().exactOptional(),
  WardsKilled: z.number().nullable().exactOptional(),
  WardsPlaced: z.number().nullable().exactOptional(),
})

export type PlayerGame = z.infer<typeof PlayerGameSchema>

export const TeamGameSchema = z.object({
  Assists: z.number().nullable().exactOptional(),
  CombatPlayerScore: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  Deaths: z.number().nullable().exactOptional(),
  DoubleKills: z.number().nullable().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FirstBaron: z.number().nullable().exactOptional(),
  FirstBlood: z.number().nullable().exactOptional(),
  FirstDragon: z.number().nullable().exactOptional(),
  FirstInhibitor: z.number().nullable().exactOptional(),
  FirstRiftHerald: z.number().nullable().exactOptional(),
  FirstTower: z.number().nullable().exactOptional(),
  GameId: z.int().exactOptional(),
  Games: z.int().exactOptional(),
  GoldEarned: z.number().nullable().exactOptional(),
  GoldSpent: z.number().nullable().exactOptional(),
  InhibitorKills: z.number().nullable().exactOptional(),
  IsClosed: z.boolean().exactOptional(),
  KillingSpree: z.number().nullable().exactOptional(),
  Kills: z.number().nullable().exactOptional(),
  LargestCriticalStrike: z.number().nullable().exactOptional(),
  LargestKillingSpree: z.number().nullable().exactOptional(),
  LargestMultiKill: z.number().nullable().exactOptional(),
  LongestTimeSpentLiving: z.number().nullable().exactOptional(),
  MagicDamageDealt: z.number().nullable().exactOptional(),
  MagicDamageDealtToChampions: z.number().nullable().exactOptional(),
  MagicDamageTaken: z.number().nullable().exactOptional(),
  MatchName: z.string().nullable().exactOptional(),
  Matches: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  NeutralMinionsKIlled: z.number().nullable().exactOptional(),
  NeutralMinionsKIlledTeamJungle: z.number().nullable().exactOptional(),
  NeutralMinionsKilledEnemyJungle: z.number().nullable().exactOptional(),
  ObjectivePlayerScore: z.number().nullable().exactOptional(),
  Opponent: z.string().nullable().exactOptional(),
  OpponentId: z.int().exactOptional(),
  PentaKills: z.number().nullable().exactOptional(),
  PhysicalDamageDealt: z.number().nullable().exactOptional(),
  PhysicalDamageDealtToChampions: z.number().nullable().exactOptional(),
  PhysicalDamageTaken: z.number().nullable().exactOptional(),
  PlayerId: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  QuadraKills: z.number().nullable().exactOptional(),
  SightWardsBoughtInGame: z.number().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamId: z.int().nullable().exactOptional(),
  TenKillsOrAssists: z.number().nullable().exactOptional(),
  TotalDamageDealt: z.number().nullable().exactOptional(),
  TotalDamageDealtToChampions: z.number().nullable().exactOptional(),
  TotalDamageTaken: z.number().nullable().exactOptional(),
  TotalHeal: z.number().nullable().exactOptional(),
  TotalMinionsKilled: z.number().nullable().exactOptional(),
  TotalPlayerScore: z.number().nullable().exactOptional(),
  TotalTimeCrowdControlDealt: z.number().nullable().exactOptional(),
  TotalUnitsHealed: z.number().nullable().exactOptional(),
  TripleKills: z.number().nullable().exactOptional(),
  TrueDamageDealt: z.number().nullable().exactOptional(),
  TrueDamageDealtToChampions: z.number().nullable().exactOptional(),
  TrueDamageTaken: z.number().nullable().exactOptional(),
  TurretKills: z.number().nullable().exactOptional(),
  UnrealKills: z.number().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  VisionWardsBoughtInGame: z.number().nullable().exactOptional(),
  WardsKilled: z.number().nullable().exactOptional(),
  WardsPlaced: z.number().nullable().exactOptional(),
})

export type TeamGame = z.infer<typeof TeamGameSchema>

export const BoxScoreSchema = z.object({
  Game: GameSchema.exactOptional(),
  Matches: z.array(MatchSchema).exactOptional(),
  PlayerGames: z.array(PlayerGameSchema).exactOptional(),
  TeamGames: z.array(TeamGameSchema).exactOptional(),
})

export type BoxScore = z.infer<typeof BoxScoreSchema>

export const ChampionSchema = z.object({
  Armor: z.number().exactOptional(),
  ArmorPerLevel: z.number().exactOptional(),
  Attack: z.number().exactOptional(),
  AttackDamage: z.number().exactOptional(),
  AttackDamagePerLevel: z.number().exactOptional(),
  AttackRange: z.number().exactOptional(),
  AttackSpeedOffset: z.number().exactOptional(),
  ChampionId: z.int().exactOptional(),
  Defense: z.number().exactOptional(),
  Difficulty: z.number().exactOptional(),
  Hp: z.number().exactOptional(),
  HpRegen: z.number().exactOptional(),
  HpRegenPerLevel: z.number().exactOptional(),
  HpUpPerLevel: z.number().exactOptional(),
  Magic: z.number().exactOptional(),
  MoveSpeed: z.number().exactOptional(),
  Mp: z.number().exactOptional(),
  MpRegen: z.number().exactOptional(),
  MpRegenPerLevel: z.number().exactOptional(),
  MpUpPerLevel: z.number().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  SpellBlock: z.number().exactOptional(),
  SpellBlockPerLevel: z.number().exactOptional(),
  Title: z.string().nullable().exactOptional(),
})

export type Champion = z.infer<typeof ChampionSchema>

export const RoundSchema = z.object({
  CurrentRound: z.boolean().exactOptional(),
  CurrentWeek: z.int().nullable().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  RoundId: z.int().exactOptional(),
  Season: z.int().exactOptional(),
  SeasonId: z.int().exactOptional(),
  SeasonType: z.int().exactOptional(),
  StartDate: z.string().nullable().exactOptional(),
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
  Name: z.string().nullable().exactOptional(),
  PlayerStatsCoverage: z.boolean().nullable().exactOptional(),
  Seasons: z.array(SeasonSchema).exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type Competition = z.infer<typeof CompetitionSchema>

export const PlayerSchema = z.object({
  BirthCity: z.string().nullable().exactOptional(),
  BirthCountry: z.string().nullable().exactOptional(),
  BirthDate: z.string().nullable().exactOptional(),
  CommonName: z.string().nullable().exactOptional(),
  FirstName: z.string().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  MatchName: z.string().nullable().exactOptional(),
  Nationality: z.string().nullable().exactOptional(),
  PlayerId: z.int().exactOptional(),
  Position: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
})

export type Player = z.infer<typeof PlayerSchema>

export const TeamDetailSchema = z.object({
  Active: z.boolean().exactOptional(),
  AreaId: z.int().nullable().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  Email: z.string().nullable().exactOptional(),
  Facebook: z.string().nullable().exactOptional(),
  Founded: z.int().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Instagram: z.string().nullable().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Players: z.array(PlayerSchema).exactOptional(),
  PrimaryColor: z.string().nullable().exactOptional(),
  QuaternaryColor: z.string().nullable().exactOptional(),
  SecondaryColor: z.string().nullable().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  TertiaryColor: z.string().nullable().exactOptional(),
  Twitter: z.string().nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
  Website: z.string().nullable().exactOptional(),
  YouTube: z.string().nullable().exactOptional(),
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
  Name: z.string().nullable().exactOptional(),
  PlayerStatsCoverage: z.boolean().nullable().exactOptional(),
  Seasons: z.array(SeasonSchema).exactOptional(),
  Teams: z.array(TeamDetailSchema).exactOptional(),
  Type: z.string().nullable().exactOptional(),
})

export type CompetitionDetail = z.infer<typeof CompetitionDetailSchema>

export const MembershipSchema = z.object({
  Active: z.boolean().exactOptional(),
  EndDate: z.string().nullable().exactOptional(),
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
  AreaId: z.int().nullable().exactOptional(),
  AreaName: z.string().nullable().exactOptional(),
  Email: z.string().nullable().exactOptional(),
  Facebook: z.string().nullable().exactOptional(),
  Founded: z.int().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Instagram: z.string().nullable().exactOptional(),
  Key: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PrimaryColor: z.string().nullable().exactOptional(),
  QuaternaryColor: z.string().nullable().exactOptional(),
  SecondaryColor: z.string().nullable().exactOptional(),
  ShortName: z.string().nullable().exactOptional(),
  TeamId: z.int().exactOptional(),
  TertiaryColor: z.string().nullable().exactOptional(),
  Twitter: z.string().nullable().exactOptional(),
  Type: z.string().nullable().exactOptional(),
  Website: z.string().nullable().exactOptional(),
  YouTube: z.string().nullable().exactOptional(),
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

export const StandingSchema = z.object({
  Games: z.int().exactOptional(),
  Group: z.string().nullable().exactOptional(),
  Losses: z.int().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Order: z.int().nullable().exactOptional(),
  Points: z.int().exactOptional(),
  RoundId: z.int().exactOptional(),
  ScoreAgainst: z.int().exactOptional(),
  ScoreDifference: z.int().exactOptional(),
  ScoreFor: z.int().exactOptional(),
  StandingId: z.int().exactOptional(),
  TeamId: z.int().exactOptional(),
  Wins: z.int().exactOptional(),
})

export type Standing = z.infer<typeof StandingSchema>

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
  response: z.array(BoxScoreSchema),
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(BoxScoreSchema),
})

export const getFormatChampionsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(ChampionSchema),
})

export const getFormatCompetitionDetailsCompetitionidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), competitionid: z.string() }),
  response: CompetitionDetailSchema,
})

export const getFormatCompetitionsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(CompetitionSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatHistoricalMembershipsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(MembershipSchema),
})

export const getFormatHistoricalMembershipsByTeamTeamidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
  response: z.array(MembershipSchema),
})

export const getFormatItemsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(ItemSchema),
})

export const getFormatMembershipsByTeamTeamidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
  response: z.array(MembershipSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), playerid: z.string() }),
  response: PlayerSchema,
})

export const getFormatPlayersHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(PlayerSchema),
})

export const getFormatPlayersByTeamTeamidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), teamid: z.string() }),
  response: z.array(PlayerSchema),
})

export const getFormatScheduleRoundidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
  response: z.array(GameSchema),
})

export const getFormatSeasonTeamsSeasonidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), seasonid: z.string() }),
  response: z.array(SeasonTeamSchema),
})

export const getFormatSpellsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(SpellSchema),
})

export const getFormatStandingsRoundidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), roundid: z.string() }),
  response: z.array(StandingSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(TeamSchema),
})

export const getFormatVenuesHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(VenueSchema),
})
