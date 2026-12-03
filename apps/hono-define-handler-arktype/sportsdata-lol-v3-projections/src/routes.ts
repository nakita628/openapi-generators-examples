import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GameSchema = type({
  'BestOf?': 'string | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DrawMoneyLine?': 'number.integer | null',
  'GameId?': 'number.integer',
  'Group?': 'string | null',
  'IsClosed?': 'boolean | null',
  'PointSpread?': 'number | null',
  'RoundId?': 'number.integer',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Status?': 'string | null',
  'TeamAId?': 'number.integer | null',
  'TeamAKey?': 'string | null',
  'TeamAMoneyLine?': 'number.integer | null',
  'TeamAName?': 'string | null',
  'TeamAPointSpreadPayout?': 'number.integer | null',
  'TeamAScore?': 'number.integer | null',
  'TeamBId?': 'number.integer | null',
  'TeamBKey?': 'string | null',
  'TeamBMoneyLine?': 'number.integer | null',
  'TeamBName?': 'string | null',
  'TeamBPointSpreadPayout?': 'number.integer | null',
  'TeamBScore?': 'number.integer | null',
  'Updated?': 'string | null',
  'UpdatedUtc?': 'string | null',
  'VenueId?': 'number.integer | null',
  'VenueType?': 'string | null',
  'Week?': 'number.integer | null',
  'Winner?': 'string | null',
})

export type Game = typeof GameSchema.infer

export const DfsSlateGameSchema = type({
  'Game?': GameSchema,
  'GameID?': 'number.integer | null',
  'OperatorGameID?': 'number.integer | null',
  'RemovedByOperator?': 'boolean | null',
  'SlateGameID?': 'number.integer',
  'SlateID?': 'number.integer',
})

export type DfsSlateGame = typeof DfsSlateGameSchema.infer

export const DfsSlatePlayerSchema = type({
  'OperatorPlayerID?': 'string | null',
  'OperatorPlayerName?': 'string | null',
  'OperatorPosition?': 'string | null',
  'OperatorRosterSlots?': type('string | null').array(),
  'OperatorSalary?': 'number.integer | null',
  'OperatorSlatePlayerID?': 'string | null',
  'PlayerGameProjectionStatID?': 'number.integer | null',
  'PlayerID?': 'number.integer | null',
  'RemovedByOperator?': 'boolean | null',
  'SlateGameID?': 'number.integer | null',
  'SlateID?': 'number.integer',
  'SlatePlayerID?': 'number.integer',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
})

export type DfsSlatePlayer = typeof DfsSlatePlayerSchema.infer

export const DfsSlateSchema = type({
  'DfsSlateGames?': type(DfsSlateGameSchema).array(),
  'DfsSlatePlayers?': type(DfsSlatePlayerSchema).array(),
  'IsMultiDaySlate?': 'boolean | null',
  'NumberOfGames?': 'number.integer | null',
  'Operator?': 'string | null',
  'OperatorDay?': 'string | null',
  'OperatorGameType?': 'string | null',
  'OperatorName?': 'string | null',
  'OperatorSlateID?': 'number.integer | null',
  'OperatorStartTime?': 'string | null',
  'RemovedByOperator?': 'boolean | null',
  'SalaryCap?': 'number.integer | null',
  'SlateID?': 'number.integer',
  'SlateRosterSlots?': type('string | null').array(),
  'VideoGameId?': 'number.integer | null',
})

export type DfsSlate = typeof DfsSlateSchema.infer

export const PlayerGameProjectionSchema = type({
  'Assists?': 'number | null',
  'CombatPlayerScore?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'Deaths?': 'number | null',
  'DoubleKills?': 'number | null',
  'FantasyPoints?': 'number | null',
  'GameId?': 'number.integer',
  'Games?': 'number.integer',
  'GoldEarned?': 'number | null',
  'GoldSpent?': 'number | null',
  'InhibitorKills?': 'number | null',
  'IsClosed?': 'boolean',
  'KillingSpree?': 'number | null',
  'Kills?': 'number | null',
  'LargestCriticalStrike?': 'number | null',
  'LargestKillingSpree?': 'number | null',
  'LargestMultiKill?': 'number | null',
  'LongestTimeSpentLiving?': 'number | null',
  'MagicDamageDealt?': 'number | null',
  'MagicDamageDealtToChampions?': 'number | null',
  'MagicDamageTaken?': 'number | null',
  'MatchName?': 'string | null',
  'Matches?': 'number.integer',
  'Name?': 'string | null',
  'NeutralMinionsKIlled?': 'number | null',
  'NeutralMinionsKIlledTeamJungle?': 'number | null',
  'NeutralMinionsKilledEnemyJungle?': 'number | null',
  'ObjectivePlayerScore?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentId?': 'number.integer',
  'PentaKills?': 'number | null',
  'PhysicalDamageDealt?': 'number | null',
  'PhysicalDamageDealtToChampions?': 'number | null',
  'PhysicalDamageTaken?': 'number | null',
  'PlayerId?': 'number.integer',
  'Position?': 'string | null',
  'QuadraKills?': 'number | null',
  'SightWardsBoughtInGame?': 'number | null',
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'TenKillsOrAssists?': 'number | null',
  'TotalDamageDealt?': 'number | null',
  'TotalDamageDealtToChampions?': 'number | null',
  'TotalDamageTaken?': 'number | null',
  'TotalHeal?': 'number | null',
  'TotalMinionsKilled?': 'number | null',
  'TotalPlayerScore?': 'number | null',
  'TotalTimeCrowdControlDealt?': 'number | null',
  'TotalUnitsHealed?': 'number | null',
  'TripleKills?': 'number | null',
  'TrueDamageDealt?': 'number | null',
  'TrueDamageDealtToChampions?': 'number | null',
  'TrueDamageTaken?': 'number | null',
  'TurretKills?': 'number | null',
  'UnrealKills?': 'number | null',
  'Updated?': 'string | null',
  'VisionWardsBoughtInGame?': 'number | null',
  'WardsKilled?': 'number | null',
  'WardsPlaced?': 'number | null',
})

export type PlayerGameProjection = typeof PlayerGameProjectionSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'", date: 'string' })['~standard'] },
  response: { '~standard': type(DfsSlateSchema).array()['~standard'] },
})

export const getFormatPlayerGameProjectionStatsByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", date: 'string' })['~standard'] },
  response: { '~standard': type(PlayerGameProjectionSchema).array()['~standard'] },
})

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler = defineHandler({
  param: {
    '~standard': type({ format: "'xml' | 'json'", date: 'string', playerid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(PlayerGameProjectionSchema).array()['~standard'] },
})
