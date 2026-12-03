import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const DfsSlateGameSchema = z.object({
  Game: GameSchema.exactOptional(),
  GameID: z.int().nullable().exactOptional(),
  OperatorGameID: z.int().nullable().exactOptional(),
  RemovedByOperator: z.boolean().nullable().exactOptional(),
  SlateGameID: z.int().exactOptional(),
  SlateID: z.int().exactOptional(),
})

export type DfsSlateGame = z.infer<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = z.object({
  OperatorPlayerID: z.string().nullable().exactOptional(),
  OperatorPlayerName: z.string().nullable().exactOptional(),
  OperatorPosition: z.string().nullable().exactOptional(),
  OperatorRosterSlots: z.array(z.string().nullable()).exactOptional(),
  OperatorSalary: z.int().nullable().exactOptional(),
  OperatorSlatePlayerID: z.string().nullable().exactOptional(),
  PlayerGameProjectionStatID: z.int().nullable().exactOptional(),
  PlayerID: z.int().nullable().exactOptional(),
  RemovedByOperator: z.boolean().nullable().exactOptional(),
  SlateGameID: z.int().nullable().exactOptional(),
  SlateID: z.int().exactOptional(),
  SlatePlayerID: z.int().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  TeamID: z.int().nullable().exactOptional(),
})

export type DfsSlatePlayer = z.infer<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = z.object({
  DfsSlateGames: z.array(DfsSlateGameSchema).exactOptional(),
  DfsSlatePlayers: z.array(DfsSlatePlayerSchema).exactOptional(),
  IsMultiDaySlate: z.boolean().nullable().exactOptional(),
  NumberOfGames: z.int().nullable().exactOptional(),
  Operator: z.string().nullable().exactOptional(),
  OperatorDay: z.string().nullable().exactOptional(),
  OperatorGameType: z.string().nullable().exactOptional(),
  OperatorName: z.string().nullable().exactOptional(),
  OperatorSlateID: z.int().nullable().exactOptional(),
  OperatorStartTime: z.string().nullable().exactOptional(),
  RemovedByOperator: z.boolean().nullable().exactOptional(),
  SalaryCap: z.int().nullable().exactOptional(),
  SlateID: z.int().exactOptional(),
  SlateRosterSlots: z.array(z.string().nullable()).exactOptional(),
  VideoGameId: z.int().nullable().exactOptional(),
})

export type DfsSlate = z.infer<typeof DfsSlateSchema>

export const PlayerGameProjectionSchema = z.object({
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

export type PlayerGameProjection = z.infer<typeof PlayerGameProjectionSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['json', 'xml']), date: z.string() }),
  response: z.array(DfsSlateSchema),
})

export const getFormatPlayerGameProjectionStatsByDateDateHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), date: z.string() }),
  response: z.array(PlayerGameProjectionSchema),
})

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler = defineHandler({
  param: z.object({
    format: z.enum(['xml', 'json']).default('xml'),
    date: z.string(),
    playerid: z.string(),
  }),
  response: z.array(PlayerGameProjectionSchema),
})
