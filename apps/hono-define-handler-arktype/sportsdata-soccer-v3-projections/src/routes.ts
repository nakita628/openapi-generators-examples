import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PlayoffAggregateScoreSchema = type({
  'Created?': 'string | null',
  'TeamA_AggregateScore?': 'number.integer',
  'TeamA_Id?': 'number.integer',
  'TeamB_AggregateScore?': 'number.integer',
  'TeamB_Id?': 'number.integer',
  'Updated?': 'string | null',
  'WinningTeamId?': 'number.integer',
})

export type PlayoffAggregateScore = typeof PlayoffAggregateScoreSchema.infer

export const GameSchema = type({
  'Attendance?': 'number.integer | null',
  'AwayTeamCountryCode?': 'string | null',
  'AwayTeamFormation?': 'string | null',
  'AwayTeamId?': 'number.integer | null',
  'AwayTeamKey?': 'string | null',
  'AwayTeamMoneyLine?': 'number.integer | null',
  'AwayTeamName?': 'string | null',
  'AwayTeamPointSpreadPayout?': 'number.integer | null',
  'AwayTeamScore?': 'number.integer | null',
  'AwayTeamScoreExtraTime?': 'number.integer | null',
  'AwayTeamScorePenalty?': 'number.integer | null',
  'AwayTeamScorePeriod1?': 'number.integer | null',
  'AwayTeamScorePeriod2?': 'number.integer | null',
  'Clock?': 'number.integer | null',
  'ClockDisplay?': 'string | null',
  'ClockExtra?': 'number.integer | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DrawMoneyLine?': 'number.integer | null',
  'GameId?': 'number.integer',
  'GlobalAwayTeamId?': 'number.integer | null',
  'GlobalGameId?': 'number.integer',
  'GlobalHomeTeamId?': 'number.integer | null',
  'Group?': 'string | null',
  'HomeTeamCountryCode?': 'string | null',
  'HomeTeamFormation?': 'string | null',
  'HomeTeamId?': 'number.integer | null',
  'HomeTeamKey?': 'string | null',
  'HomeTeamMoneyLine?': 'number.integer | null',
  'HomeTeamName?': 'string | null',
  'HomeTeamPointSpreadPayout?': 'number.integer | null',
  'HomeTeamScore?': 'number.integer | null',
  'HomeTeamScoreExtraTime?': 'number.integer | null',
  'HomeTeamScorePenalty?': 'number.integer | null',
  'HomeTeamScorePeriod1?': 'number.integer | null',
  'HomeTeamScorePeriod2?': 'number.integer | null',
  'IsClosed?': 'boolean | null',
  'OverPayout?': 'number.integer | null',
  'OverUnder?': 'number | null',
  'Period?': 'string | null',
  'PlayoffAggregateScore?': PlayoffAggregateScoreSchema,
  'PointSpread?': 'number | null',
  'RoundId?': 'number.integer',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Status?': 'string | null',
  'UnderPayout?': 'number.integer | null',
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
  'CompetitionId?': 'number.integer | null',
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

export const PlayerSchema = type({
  'BirthCity?': 'string | null',
  'BirthCountry?': 'string | null',
  'BirthDate?': 'string | null',
  'CommonName?': 'string | null',
  'DraftKingsPosition?': 'string | null',
  'FirstName?': 'string | null',
  'Foot?': 'string | null',
  'Gender?': 'string | null',
  'Height?': 'number.integer | null',
  'InjuryBodyPart?': 'string | null',
  'InjuryNotes?': 'string | null',
  'InjuryStartDate?': 'string | null',
  'InjuryStatus?': 'string | null',
  'Jersey?': 'number.integer | null',
  'LastName?': 'string | null',
  'Nationality?': 'string | null',
  'PhotoUrl?': 'string | null',
  'PlayerId?': 'number.integer',
  'Position?': 'string | null',
  'PositionCategory?': 'string | null',
  'RotoWirePlayerID?': 'number.integer | null',
  'ShortName?': 'string | null',
  'Updated?': 'string | null',
  'UsaTodayHeadshotNoBackgroundUpdated?': 'string | null',
  'UsaTodayHeadshotNoBackgroundUrl?': 'string | null',
  'UsaTodayHeadshotUpdated?': 'string | null',
  'UsaTodayHeadshotUrl?': 'string | null',
  'UsaTodayPlayerID?': 'number.integer | null',
  'Weight?': 'number.integer | null',
})

export type Player = typeof PlayerSchema.infer

export const PlayerGameProjectionSchema = type({
  'Assists?': 'number | null',
  'BlockedShots?': 'number | null',
  'Captain?': 'boolean | null',
  'CornersWon?': 'number | null',
  'Crosses?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DefenderCleanSheets?': 'number | null',
  'DraftKingsPosition?': 'string | null',
  'DraftKingsSalary?': 'number.integer | null',
  'FanDuelPosition?': 'string | null',
  'FanDuelSalary?': 'number.integer | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsMondogoal?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'Fouled?': 'number | null',
  'Fouls?': 'number | null',
  'GameId?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'GlobalGameId?': 'number.integer | null',
  'GlobalOpponentId?': 'number.integer | null',
  'GlobalTeamId?': 'number.integer | null',
  'GoalkeeperCleanSheets?': 'number | null',
  'GoalkeeperGoalsAgainst?': 'number | null',
  'GoalkeeperSaves?': 'number | null',
  'GoalkeeperSingleGoalAgainst?': 'number | null',
  'GoalkeeperWins?': 'number | null',
  'Goals?': 'number | null',
  'HomeOrAway?': 'string | null',
  'InjuryBodyPart?': 'string | null',
  'InjuryNotes?': 'string | null',
  'InjuryStartDate?': 'string | null',
  'InjuryStatus?': 'string | null',
  'Interceptions?': 'number | null',
  'IsGameOver?': 'boolean',
  'Jersey?': 'number.integer | null',
  'LastManTackle?': 'number | null',
  'Minutes?': 'number | null',
  'MondogoalPosition?': 'string | null',
  'MondogoalSalary?': 'number.integer | null',
  'Name?': 'string | null',
  'Offsides?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentId?': 'number.integer | null',
  'OpponentScore?': 'number | null',
  'OwnGoals?': 'number | null',
  'Passes?': 'number | null',
  'PassesCompleted?': 'number | null',
  'PenaltiesConceded?': 'number | null',
  'PenaltiesWon?': 'number | null',
  'PenaltyKickGoals?': 'number | null',
  'PenaltyKickMisses?': 'number | null',
  'PenaltyKickSaves?': 'number | null',
  'PlayerId?': 'number.integer | null',
  'Position?': 'string | null',
  'PositionCategory?': 'string | null',
  'RedCards?': 'number | null',
  'RoundId?': 'number.integer | null',
  'Score?': 'number | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'ShortName?': 'string | null',
  'Shots?': 'number | null',
  'ShotsOnGoal?': 'number | null',
  'Started?': 'number.integer | null',
  'StatId?': 'number.integer',
  'Suspension?': 'boolean | null',
  'SuspensionReason?': 'string | null',
  'Tackles?': 'number | null',
  'TacklesWon?': 'number | null',
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'Touches?': 'number | null',
  'Updated?': 'string | null',
  'UpdatedUtc?': 'string | null',
  'YahooPosition?': 'string | null',
  'YahooSalary?': 'number.integer | null',
  'YellowCards?': 'number | null',
  'YellowRedCards?': 'number | null',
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

export const getFormatInjuredPlayersCompetitionHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", competition: 'string' })['~standard'] },
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
})

export const getFormatPlayerGameProjectionStatsByCompetitionCompetitionDateHandler = defineHandler({
  param: {
    '~standard': type({ format: "'xml' | 'json'", competition: 'string', date: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(PlayerGameProjectionSchema).array()['~standard'] },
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

export const getFormatUpcomingDfsSlatesByCompetitionCompetitionIdHandler = defineHandler({
  param: { '~standard': type({ format: "'json' | 'xml'", competitionId: 'string' })['~standard'] },
  response: { '~standard': type(DfsSlateSchema).array()['~standard'] },
})
