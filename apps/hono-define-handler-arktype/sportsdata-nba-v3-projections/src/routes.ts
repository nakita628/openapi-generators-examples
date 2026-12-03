import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DepthChartSchema = type({
  'DepthChartID?': 'number.integer',
  'DepthOrder?': 'number.integer | null',
  'Name?': 'string | null',
  'PlayerID?': 'number.integer | null',
  'Position?': 'string | null',
  'PositionCategory?': 'string | null',
  'TeamID?': 'number.integer',
  'Updated?': 'string | null',
})

export type DepthChart = typeof DepthChartSchema.infer

export const QuarterSchema = type({
  'AwayScore?': 'number.integer | null',
  'GameID?': 'number.integer',
  'HomeScore?': 'number.integer | null',
  'Name?': 'string | null',
  'Number?': 'number.integer',
  'QuarterID?': 'number.integer',
})

export type Quarter = typeof QuarterSchema.infer

export const SeriesSchema = type({
  'AwayTeamWins?': 'number.integer',
  'GameNumber?': 'number.integer',
  'HomeTeamWins?': 'number.integer',
  'MaxLength?': 'number.integer',
})

export type Series = typeof SeriesSchema.infer

export const GameSchema = type({
  'AlternateID?': 'number.integer | null',
  'Attendance?': 'number.integer | null',
  'AwayRotationNumber?': 'number.integer | null',
  'AwayTeam?': 'string | null',
  'AwayTeamID?': 'number.integer',
  'AwayTeamMoneyLine?': 'number.integer | null',
  'AwayTeamScore?': 'number.integer | null',
  'Channel?': 'string | null',
  'CrewChiefID?': 'number.integer | null',
  'DateTime?': 'string | null',
  'DateTimeUTC?': 'string | null',
  'Day?': 'string | null',
  'GameEndDateTime?': 'string | null',
  'GameID?': 'number.integer',
  'GlobalAwayTeamID?': 'number.integer',
  'GlobalGameID?': 'number.integer',
  'GlobalHomeTeamID?': 'number.integer',
  'HomeRotationNumber?': 'number.integer | null',
  'HomeTeam?': 'string | null',
  'HomeTeamID?': 'number.integer',
  'HomeTeamMoneyLine?': 'number.integer | null',
  'HomeTeamScore?': 'number.integer | null',
  'IsClosed?': 'boolean',
  'LastPlay?': 'string | null',
  'NeutralVenue?': 'boolean | null',
  'OverPayout?': 'number.integer | null',
  'OverUnder?': 'number | null',
  'PointSpread?': 'number | null',
  'PointSpreadAwayTeamMoneyLine?': 'number.integer | null',
  'PointSpreadHomeTeamMoneyLine?': 'number.integer | null',
  'Quarter?': 'string | null',
  'Quarters?': type(QuarterSchema).array(),
  'RefereeID?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'SeriesInfo?': SeriesSchema,
  'StadiumID?': 'number.integer | null',
  'Status?': 'string | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
  'UmpireID?': 'number.integer | null',
  'UnderPayout?': 'number.integer | null',
  'Updated?': 'string | null',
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
})

export type DfsSlate = typeof DfsSlateSchema.infer

export const LineupSchema = type({
  'Confirmed?': 'boolean | null',
  'FirstName?': 'string | null',
  'LastName?': 'string | null',
  'PlayerID?': 'number.integer',
  'Position?': 'string | null',
  'Starting?': 'boolean | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer',
})

export type Lineup = typeof LineupSchema.infer

export const PlayerSchema = type({
  'BirthCity?': 'string | null',
  'BirthCountry?': 'string | null',
  'BirthDate?': 'string | null',
  'BirthState?': 'string | null',
  'College?': 'string | null',
  'DepthChartOrder?': 'number.integer | null',
  'DepthChartPosition?': 'string | null',
  'DraftKingsName?': 'string | null',
  'DraftKingsPlayerID?': 'number.integer | null',
  'Experience?': 'number.integer | null',
  'FanDuelName?': 'string | null',
  'FanDuelPlayerID?': 'number.integer | null',
  'FantasyAlarmPlayerID?': 'number.integer | null',
  'FantasyDraftName?': 'string | null',
  'FantasyDraftPlayerID?': 'number.integer | null',
  'FirstName?': 'string | null',
  'GlobalTeamID?': 'number.integer | null',
  'Height?': 'number.integer | null',
  'HighSchool?': 'string | null',
  'InjuryBodyPart?': 'string | null',
  'InjuryNotes?': 'string | null',
  'InjuryStartDate?': 'string | null',
  'InjuryStatus?': 'string | null',
  'Jersey?': 'number.integer | null',
  'LastName?': 'string | null',
  'NbaDotComPlayerID?': 'number.integer | null',
  'PhotoUrl?': 'string | null',
  'PlayerID?': 'number.integer',
  'Position?': 'string | null',
  'PositionCategory?': 'string | null',
  'RotoWirePlayerID?': 'number.integer | null',
  'RotoworldPlayerID?': 'number.integer | null',
  'Salary?': 'number.integer | null',
  'SportRadarPlayerID?': 'string | null',
  'SportsDataID?': 'string | null',
  'SportsDirectPlayerID?': 'number.integer | null',
  'StatsPlayerID?': 'number.integer | null',
  'Status?': 'string | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'UsaTodayHeadshotNoBackgroundUpdated?': 'string | null',
  'UsaTodayHeadshotNoBackgroundUrl?': 'string | null',
  'UsaTodayHeadshotUpdated?': 'string | null',
  'UsaTodayHeadshotUrl?': 'string | null',
  'UsaTodayPlayerID?': 'number.integer | null',
  'Weight?': 'number.integer | null',
  'XmlTeamPlayerID?': 'number.integer | null',
  'YahooName?': 'string | null',
  'YahooPlayerID?': 'number.integer | null',
})

export type Player = typeof PlayerSchema.infer

export const PlayerGameProjectionSchema = type({
  'Assists?': 'number | null',
  'AssistsPercentage?': 'number | null',
  'BlockedShots?': 'number | null',
  'BlocksPercentage?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DefensiveRebounds?': 'number | null',
  'DefensiveReboundsPercentage?': 'number | null',
  'DoubleDoubles?': 'number | null',
  'DraftKingsPosition?': 'string | null',
  'DraftKingsSalary?': 'number.integer | null',
  'EffectiveFieldGoalsPercentage?': 'number | null',
  'FanDuelPosition?': 'string | null',
  'FanDuelSalary?': 'number.integer | null',
  'FantasyDataSalary?': 'number.integer | null',
  'FantasyDraftPosition?': 'string | null',
  'FantasyDraftSalary?': 'number.integer | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsFantasyDraft?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldGoalsAttempted?': 'number | null',
  'FieldGoalsMade?': 'number | null',
  'FieldGoalsPercentage?': 'number | null',
  'FreeThrowsAttempted?': 'number | null',
  'FreeThrowsMade?': 'number | null',
  'FreeThrowsPercentage?': 'number | null',
  'GameID?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'GlobalGameID?': 'number.integer | null',
  'GlobalOpponentID?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'HomeOrAway?': 'string | null',
  'InjuryBodyPart?': 'string | null',
  'InjuryNotes?': 'string | null',
  'InjuryStartDate?': 'string | null',
  'InjuryStatus?': 'string | null',
  'IsClosed?': 'boolean',
  'IsGameOver?': 'boolean',
  'LineupConfirmed?': 'boolean | null',
  'LineupStatus?': 'string | null',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'OpponentPositionRank?': 'number.integer | null',
  'OpponentRank?': 'number.integer | null',
  'PersonalFouls?': 'number | null',
  'PlayerEfficiencyRating?': 'number | null',
  'PlayerID?': 'number.integer | null',
  'PlusMinus?': 'number | null',
  'Points?': 'number | null',
  'Position?': 'string | null',
  'Rebounds?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Seconds?': 'number.integer | null',
  'Started?': 'number.integer | null',
  'StatID?': 'number.integer',
  'Steals?': 'number | null',
  'StealsPercentage?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'ThreePointersAttempted?': 'number | null',
  'ThreePointersMade?': 'number | null',
  'ThreePointersPercentage?': 'number | null',
  'TotalReboundsPercentage?': 'number | null',
  'TripleDoubles?': 'number | null',
  'TrueShootingAttempts?': 'number | null',
  'TrueShootingPercentage?': 'number | null',
  'TurnOversPercentage?': 'number | null',
  'Turnovers?': 'number | null',
  'TwoPointersAttempted?': 'number | null',
  'TwoPointersMade?': 'number | null',
  'TwoPointersPercentage?': 'number | null',
  'Updated?': 'string | null',
  'UsageRatePercentage?': 'number | null',
  'YahooPosition?': 'string | null',
  'YahooSalary?': 'number.integer | null',
})

export type PlayerGameProjection = typeof PlayerGameProjectionSchema.infer

export const PlayerSeasonProjectionSchema = type({
  'Assists?': 'number | null',
  'AssistsPercentage?': 'number | null',
  'BlockedShots?': 'number | null',
  'BlocksPercentage?': 'number | null',
  'DefensiveRebounds?': 'number | null',
  'DefensiveReboundsPercentage?': 'number | null',
  'DoubleDoubles?': 'number | null',
  'EffectiveFieldGoalsPercentage?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsFantasyDraft?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldGoalsAttempted?': 'number | null',
  'FieldGoalsMade?': 'number | null',
  'FieldGoalsPercentage?': 'number | null',
  'FreeThrowsAttempted?': 'number | null',
  'FreeThrowsMade?': 'number | null',
  'FreeThrowsPercentage?': 'number | null',
  'Games?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'IsClosed?': 'boolean',
  'LineupConfirmed?': 'boolean | null',
  'LineupStatus?': 'string | null',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'PersonalFouls?': 'number | null',
  'PlayerEfficiencyRating?': 'number | null',
  'PlayerID?': 'number.integer | null',
  'PlusMinus?': 'number | null',
  'Points?': 'number | null',
  'Position?': 'string | null',
  'Rebounds?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Seconds?': 'number.integer | null',
  'Started?': 'number.integer | null',
  'StatID?': 'number.integer',
  'Steals?': 'number | null',
  'StealsPercentage?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'ThreePointersAttempted?': 'number | null',
  'ThreePointersMade?': 'number | null',
  'ThreePointersPercentage?': 'number | null',
  'TotalReboundsPercentage?': 'number | null',
  'TripleDoubles?': 'number | null',
  'TrueShootingAttempts?': 'number | null',
  'TrueShootingPercentage?': 'number | null',
  'TurnOversPercentage?': 'number | null',
  'Turnovers?': 'number | null',
  'TwoPointersAttempted?': 'number | null',
  'TwoPointersMade?': 'number | null',
  'TwoPointersPercentage?': 'number | null',
  'Updated?': 'string | null',
  'UsageRatePercentage?': 'number | null',
})

export type PlayerSeasonProjection = typeof PlayerSeasonProjectionSchema.infer

export const StartingLineupsSchema = type({
  'AwayLineup?': type(LineupSchema).array(),
  'AwayTeam?': 'string | null',
  'AwayTeamID?': 'number.integer | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'GameID?': 'number.integer',
  'HomeLineup?': type(LineupSchema).array(),
  'HomeTeam?': 'string | null',
  'HomeTeamID?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Status?': 'string | null',
})

export type StartingLineups = typeof StartingLineupsSchema.infer

export const TeamDepthChartSchema = type({
  'DepthCharts?': type(DepthChartSchema).array(),
  'TeamID?': 'number.integer',
})

export type TeamDepthChart = typeof TeamDepthChartSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDepthChartsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(TeamDepthChartSchema).array()['~standard'] },
})

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(DfsSlateSchema).array()['~standard'] },
})

export const getFormatInjuredPlayersHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
})

export const getFormatPlayerGameProjectionStatsByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(PlayerGameProjectionSchema).array()['~standard'] },
})

export const getFormatPlayerGameProjectionStatsByPlayerDatePlayeridHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", date: 'string', playerid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PlayerGameProjectionSchema['~standard'] },
})

export const getFormatPlayerSeasonProjectionStatsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(PlayerSeasonProjectionSchema).array()['~standard'] },
})

export const getFormatPlayerSeasonProjectionStatsByPlayerSeasonPlayeridHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", season: 'string', playerid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PlayerSeasonProjectionSchema['~standard'] },
})

export const getFormatPlayerSeasonProjectionStatsByTeamSeasonTeamHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' })['~standard'],
  },
  response: { '~standard': type(PlayerSeasonProjectionSchema).array()['~standard'] },
})

export const getFormatStartingLineupsByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(StartingLineupsSchema).array()['~standard'] },
})
