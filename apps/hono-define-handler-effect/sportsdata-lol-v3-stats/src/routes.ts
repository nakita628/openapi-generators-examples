import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const AreaSchema = Schema.Struct({
  AreaId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CountryCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Area = Schema.Schema.Type<typeof AreaSchema>

export const GameSchema = Schema.Struct({
  BestOf: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DrawMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Group: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsClosed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RoundId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamAId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamAKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamAMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamAName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamAPointSpreadPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamAScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamBId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamBKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamBMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamBName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamBPointSpreadPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamBScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpdatedUtc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  VenueId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  VenueType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Week: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Winner: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const ChampionInfoSchema = Schema.Struct({
  ChampionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Title: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ChampionInfo = Schema.Schema.Type<typeof ChampionInfoSchema>

export const MatchBanSchema = Schema.Struct({
  Champion: Schema.optionalKey(ChampionInfoSchema),
  ChampionId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  MatchId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type MatchBan = Schema.Schema.Type<typeof MatchBanSchema>

export const ItemSchema = Schema.Struct({
  GoldBase: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GoldSell: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GoldTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ItemId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const SpellSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SpellId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Spell = Schema.Schema.Type<typeof SpellSchema>

export const PlayerMatchSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Champion: Schema.optionalKey(ChampionInfoSchema),
  ChampionId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ChampionLevel: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CombatPlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Deaths: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GoldEarned: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoldSpent: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InhibitorKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  Items: Schema.optionalKey(Schema.Array(ItemSchema)),
  KillingSpree: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Kills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Lane: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LargestCriticalStrike: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestKillingSpree: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestMultiKill: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LongestTimeSpentLiving: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MatchId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  MatchName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Matches: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NeutralMinionsKIlled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  NeutralMinionsKIlledTeamJungle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  NeutralMinionsKilledEnemyJungle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ObjectivePlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PentaKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuadraKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Role: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SightWardsBoughtInGame: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Spells: Schema.optionalKey(Schema.Array(SpellSchema)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TenKillsOrAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalHeal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalMinionsKilled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalPlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalTimeCrowdControlDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalUnitsHealed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TripleKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurretKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  UnrealKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  VisionWardsBoughtInGame: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WardsKilled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WardsPlaced: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type PlayerMatch = Schema.Schema.Type<typeof PlayerMatchSchema>

export const TeamMatchSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  CombatPlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Deaths: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstBaron: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstBlood: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstDragon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstInhibitor: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstRiftHerald: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstTower: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GoldEarned: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoldSpent: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InhibitorKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  KillingSpree: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Kills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestCriticalStrike: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestKillingSpree: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestMultiKill: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LongestTimeSpentLiving: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MatchName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Matches: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NeutralMinionsKIlled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  NeutralMinionsKIlledTeamJungle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  NeutralMinionsKilledEnemyJungle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ObjectivePlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PentaKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuadraKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SightWardsBoughtInGame: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TenKillsOrAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalHeal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalMinionsKilled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalPlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalTimeCrowdControlDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalUnitsHealed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TripleKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurretKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  UnrealKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  VisionWardsBoughtInGame: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WardsKilled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WardsPlaced: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type TeamMatch = Schema.Schema.Type<typeof TeamMatchSchema>

export const MatchSchema = Schema.Struct({
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GameVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
  MapName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  MatchBans: Schema.optionalKey(Schema.Array(MatchBanSchema)),
  Number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerMatches: Schema.optionalKey(Schema.Array(PlayerMatchSchema)),
  TeamMatches: Schema.optionalKey(Schema.Array(TeamMatchSchema)),
  WinningTeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Match = Schema.Schema.Type<typeof MatchSchema>

export const PlayerGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  CombatPlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Deaths: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GoldEarned: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoldSpent: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InhibitorKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  KillingSpree: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Kills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestCriticalStrike: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestKillingSpree: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestMultiKill: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LongestTimeSpentLiving: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MatchName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Matches: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NeutralMinionsKIlled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  NeutralMinionsKIlledTeamJungle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  NeutralMinionsKilledEnemyJungle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ObjectivePlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PentaKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuadraKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SightWardsBoughtInGame: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TenKillsOrAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalHeal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalMinionsKilled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalPlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalTimeCrowdControlDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalUnitsHealed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TripleKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurretKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  UnrealKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  VisionWardsBoughtInGame: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WardsKilled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WardsPlaced: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type PlayerGame = Schema.Schema.Type<typeof PlayerGameSchema>

export const TeamGameSchema = Schema.Struct({
  Assists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  CombatPlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Deaths: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DoubleKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstBaron: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstBlood: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstDragon: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstInhibitor: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstRiftHerald: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FirstTower: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GameId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GoldEarned: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GoldSpent: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  InhibitorKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  IsClosed: Schema.optionalKey(Schema.Boolean),
  KillingSpree: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Kills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestCriticalStrike: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestKillingSpree: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LargestMultiKill: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LongestTimeSpentLiving: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MagicDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MatchName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Matches: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NeutralMinionsKIlled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  NeutralMinionsKIlledTeamJungle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  NeutralMinionsKilledEnemyJungle: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ObjectivePlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PentaKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PhysicalDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuadraKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SightWardsBoughtInGame: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TenKillsOrAssists: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalHeal: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalMinionsKilled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalPlayerScore: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalTimeCrowdControlDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TotalUnitsHealed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TripleKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageDealt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageDealtToChampions: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TrueDamageTaken: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TurretKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  UnrealKills: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  VisionWardsBoughtInGame: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WardsKilled: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  WardsPlaced: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type TeamGame = Schema.Schema.Type<typeof TeamGameSchema>

export const BoxScoreSchema = Schema.Struct({
  Game: Schema.optionalKey(GameSchema),
  Matches: Schema.optionalKey(Schema.Array(MatchSchema)),
  PlayerGames: Schema.optionalKey(Schema.Array(PlayerGameSchema)),
  TeamGames: Schema.optionalKey(Schema.Array(TeamGameSchema)),
})

export type BoxScore = Schema.Schema.Type<typeof BoxScoreSchema>

export const ChampionSchema = Schema.Struct({
  Armor: Schema.optionalKey(Schema.Number),
  ArmorPerLevel: Schema.optionalKey(Schema.Number),
  Attack: Schema.optionalKey(Schema.Number),
  AttackDamage: Schema.optionalKey(Schema.Number),
  AttackDamagePerLevel: Schema.optionalKey(Schema.Number),
  AttackRange: Schema.optionalKey(Schema.Number),
  AttackSpeedOffset: Schema.optionalKey(Schema.Number),
  ChampionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Defense: Schema.optionalKey(Schema.Number),
  Difficulty: Schema.optionalKey(Schema.Number),
  Hp: Schema.optionalKey(Schema.Number),
  HpRegen: Schema.optionalKey(Schema.Number),
  HpRegenPerLevel: Schema.optionalKey(Schema.Number),
  HpUpPerLevel: Schema.optionalKey(Schema.Number),
  Magic: Schema.optionalKey(Schema.Number),
  MoveSpeed: Schema.optionalKey(Schema.Number),
  Mp: Schema.optionalKey(Schema.Number),
  MpRegen: Schema.optionalKey(Schema.Number),
  MpRegenPerLevel: Schema.optionalKey(Schema.Number),
  MpUpPerLevel: Schema.optionalKey(Schema.Number),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SpellBlock: Schema.optionalKey(Schema.Number),
  SpellBlockPerLevel: Schema.optionalKey(Schema.Number),
  Title: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Champion = Schema.Schema.Type<typeof ChampionSchema>

export const RoundSchema = Schema.Struct({
  CurrentRound: Schema.optionalKey(Schema.Boolean),
  CurrentWeek: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  EndDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RoundId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Round = Schema.Schema.Type<typeof RoundSchema>

export const SeasonSchema = Schema.Struct({
  CompetitionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CompetitionName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentSeason: Schema.optionalKey(Schema.Boolean),
  EndDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Rounds: Schema.optionalKey(Schema.Array(RoundSchema)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Season = Schema.Schema.Type<typeof SeasonSchema>

export const CompetitionSchema = Schema.Struct({
  AreaId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AreaName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CompetitionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Format: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerStatsCoverage: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Seasons: Schema.optionalKey(Schema.Array(SeasonSchema)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Competition = Schema.Schema.Type<typeof CompetitionSchema>

export const PlayerSchema = Schema.Struct({
  BirthCity: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthCountry: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CommonName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  MatchName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nationality: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const TeamDetailSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  AreaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AreaName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Facebook: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Founded: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Instagram: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Players: Schema.optionalKey(Schema.Array(PlayerSchema)),
  PrimaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuaternaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SecondaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TertiaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Twitter: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YouTube: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type TeamDetail = Schema.Schema.Type<typeof TeamDetailSchema>

export const CompetitionDetailSchema = Schema.Struct({
  AreaId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AreaName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CompetitionId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  CurrentSeason: Schema.optionalKey(SeasonSchema),
  Format: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Games: Schema.optionalKey(Schema.Array(GameSchema)),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerStatsCoverage: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Seasons: Schema.optionalKey(Schema.Array(SeasonSchema)),
  Teams: Schema.optionalKey(Schema.Array(TeamDetailSchema)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type CompetitionDetail = Schema.Schema.Type<typeof CompetitionDetailSchema>

export const MembershipSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  EndDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  MembershipId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamArea: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Membership = Schema.Schema.Type<typeof MembershipSchema>

export const TeamSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  AreaId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AreaName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Facebook: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Founded: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Instagram: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PrimaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuaternaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SecondaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TertiaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Twitter: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Website: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YouTube: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const SeasonTeamSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.Boolean),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SeasonId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonTeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(TeamSchema),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type SeasonTeam = Schema.Schema.Type<typeof SeasonTeamSchema>

export const StandingSchema = Schema.Struct({
  Games: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Group: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Losses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Order: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  RoundId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoreAgainst: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoreDifference: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoreFor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StandingId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Standing = Schema.Schema.Type<typeof StandingSchema>

export const VenueSchema = Schema.Struct({
  Address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Capacity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname1: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Nickname2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Open: Schema.optionalKey(Schema.Boolean),
  Opened: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  VenueId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Zip: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Venue = Schema.Schema.Type<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatActiveMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatAreasHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AreaSchema)),
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      gameid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)),
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoxScoreSchema)),
})

export const getFormatChampionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChampionSchema)),
})

export const getFormatCompetitionDetailsCompetitionidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      competitionid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(CompetitionDetailSchema),
})

export const getFormatCompetitionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CompetitionSchema)),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatHistoricalMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatHistoricalMembershipsByTeamTeamidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      teamid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ItemSchema)),
})

export const getFormatMembershipsByTeamTeamidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      teamid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerSchema),
})

export const getFormatPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatPlayersByTeamTeamidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      teamid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatScheduleRoundidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      roundid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatSeasonTeamsSeasonidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      seasonid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SeasonTeamSchema)),
})

export const getFormatSpellsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SpellSchema)),
})

export const getFormatStandingsRoundidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      roundid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StandingSchema)),
})

export const getFormatTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getFormatVenuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VenueSchema)),
})
