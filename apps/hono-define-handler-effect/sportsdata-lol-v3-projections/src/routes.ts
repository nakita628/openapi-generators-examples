import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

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

export const DfsSlateGameSchema = Schema.Struct({
  Game: Schema.optionalKey(GameSchema),
  GameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OperatorGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RemovedByOperator: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SlateGameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlateID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type DfsSlateGame = Schema.Schema.Type<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = Schema.Struct({
  OperatorPlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorPlayerName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorRosterSlots: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
  OperatorSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OperatorSlatePlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerGameProjectionStatID: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RemovedByOperator: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SlateGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SlateID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlatePlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type DfsSlatePlayer = Schema.Schema.Type<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = Schema.Struct({
  DfsSlateGames: Schema.optionalKey(Schema.Array(DfsSlateGameSchema)),
  DfsSlatePlayers: Schema.optionalKey(Schema.Array(DfsSlatePlayerSchema)),
  IsMultiDaySlate: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  NumberOfGames: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Operator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorDay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorGameType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OperatorSlateID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OperatorStartTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RemovedByOperator: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  SalaryCap: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SlateID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SlateRosterSlots: Schema.optionalKey(Schema.Array(Schema.NullOr(Schema.String))),
  VideoGameId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type DfsSlate = Schema.Schema.Type<typeof DfsSlateSchema>

export const PlayerGameProjectionSchema = Schema.Struct({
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

export type PlayerGameProjection = Schema.Schema.Type<typeof PlayerGameProjectionSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.Literals(['json', 'xml']), date: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DfsSlateSchema)),
})

export const getFormatPlayerGameProjectionStatsByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerGameProjectionSchema)),
})

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      date: Schema.String,
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerGameProjectionSchema)),
})
