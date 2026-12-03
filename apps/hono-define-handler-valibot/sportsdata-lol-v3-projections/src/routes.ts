import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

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
    VideoGameId: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type DfsSlate = v.InferOutput<typeof DfsSlateSchema>

export const PlayerGameProjectionSchema = v.partial(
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

export type PlayerGameProjection = v.InferOutput<typeof PlayerGameProjectionSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: v.object({ format: v.picklist(['json', 'xml']), date: v.string() }),
  response: v.array(DfsSlateSchema),
})

export const getFormatPlayerGameProjectionStatsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), date: v.string() }),
  response: v.array(PlayerGameProjectionSchema),
})

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['xml', 'json']), 'xml'),
    date: v.string(),
    playerid: v.string(),
  }),
  response: v.array(PlayerGameProjectionSchema),
})
