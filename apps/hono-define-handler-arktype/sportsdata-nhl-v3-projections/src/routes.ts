import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PenaltySchema = type({
  'BenchPenaltyServedByPlayerID?': 'number.integer | null',
  'Description?': 'string | null',
  'DrawnByPlayerID?': 'number.integer | null',
  'DrawnByTeamID?': 'number.integer | null',
  'IsBenchPenalty?': 'boolean | null',
  'PenalizedPlayerID?': 'number.integer | null',
  'PenalizedTeamID?': 'number.integer | null',
  'PenaltyID?': 'number.integer',
  'PenaltyMinutes?': 'number.integer | null',
  'PeriodID?': 'number.integer',
  'Sequence?': 'number.integer | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
})

export type Penalty = typeof PenaltySchema.infer

export const ScoringPlaySchema = type({
  'AllowedByTeamID?': 'number.integer | null',
  'AssistedByPlayerID1?': 'number.integer | null',
  'AssistedByPlayerID2?': 'number.integer | null',
  'AwayTeamScore?': 'number.integer | null',
  'EmptyNet?': 'boolean | null',
  'HomeTeamScore?': 'number.integer | null',
  'PeriodID?': 'number.integer',
  'PowerPlay?': 'boolean | null',
  'ScoredByPlayerID?': 'number.integer | null',
  'ScoredByTeamID?': 'number.integer | null',
  'ScoringPlayID?': 'number.integer',
  'Sequence?': 'number.integer | null',
  'ShortHanded?': 'boolean | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
})

export type ScoringPlay = typeof ScoringPlaySchema.infer

export const PeriodSchema = type({
  'AwayScore?': 'number.integer | null',
  'GameID?': 'number.integer',
  'HomeScore?': 'number.integer | null',
  'Name?': 'string | null',
  'Penalties?': type(PenaltySchema).array(),
  'PeriodID?': 'number.integer',
  'ScoringPlays?': type(ScoringPlaySchema).array(),
})

export type Period = typeof PeriodSchema.infer

export const SeriesSchema = type({
  'AwayTeamWins?': 'number.integer',
  'GameNumber?': 'number.integer',
  'HomeTeamWins?': 'number.integer',
  'MaxLength?': 'number.integer',
})

export type Series = typeof SeriesSchema.infer

export const GameSchema = type({
  'Attendance?': 'number.integer | null',
  'AwayRotationNumber?': 'number.integer | null',
  'AwayTeam?': 'string | null',
  'AwayTeamID?': 'number.integer',
  'AwayTeamMoneyLine?': 'number.integer | null',
  'AwayTeamScore?': 'number.integer | null',
  'Channel?': 'string | null',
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
  'IsClosed?': 'boolean | null',
  'LastPlay?': 'string | null',
  'NeutralVenue?': 'boolean | null',
  'OverPayout?': 'number.integer | null',
  'OverUnder?': 'number | null',
  'Period?': 'string | null',
  'Periods?': type(PeriodSchema).array(),
  'PointSpread?': 'number | null',
  'PointSpreadAwayTeamMoneyLine?': 'number.integer | null',
  'PointSpreadHomeTeamMoneyLine?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'SeriesInfo?': SeriesSchema,
  'StadiumID?': 'number.integer | null',
  'Status?': 'string | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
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

export const GoaltenderSchema = type({
  'Confirmed?': 'boolean',
  'FirstName?': 'string | null',
  'Jersey?': 'number.integer | null',
  'LastName?': 'string | null',
  'PlayerID?': 'number.integer',
  'Team?': 'string | null',
  'TeamID?': 'number.integer',
})

export type Goaltender = typeof GoaltenderSchema.infer

export const PlayerSchema = type({
  'BirthCity?': 'string | null',
  'BirthDate?': 'string | null',
  'BirthState?': 'string | null',
  'Catches?': 'string | null',
  'DepthChartOrder?': 'number.integer | null',
  'DepthChartPosition?': 'string | null',
  'DraftKingsName?': 'string | null',
  'DraftKingsPlayerID?': 'number.integer | null',
  'FanDuelName?': 'string | null',
  'FanDuelPlayerID?': 'number.integer | null',
  'FantasyAlarmPlayerID?': 'number.integer | null',
  'FantasyDraftName?': 'string | null',
  'FantasyDraftPlayerID?': 'number.integer | null',
  'FirstName?': 'string | null',
  'GlobalTeamID?': 'number.integer | null',
  'Height?': 'number.integer | null',
  'InjuryBodyPart?': 'string | null',
  'InjuryNotes?': 'string | null',
  'InjuryStartDate?': 'string | null',
  'InjuryStatus?': 'string | null',
  'Jersey?': 'number.integer | null',
  'LastName?': 'string | null',
  'PhotoUrl?': 'string | null',
  'PlayerID?': 'number.integer',
  'Position?': 'string | null',
  'RotoWirePlayerID?': 'number.integer | null',
  'RotoworldPlayerID?': 'number.integer | null',
  'Shoots?': 'string | null',
  'SportRadarPlayerID?': 'string | null',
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
  'BenchPenaltyMinutes?': 'number | null',
  'Blocks?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DraftKingsPosition?': 'string | null',
  'DraftKingsSalary?': 'number.integer | null',
  'EmptyNetGoals?': 'number | null',
  'FaceoffsLost?': 'number | null',
  'FaceoffsWon?': 'number | null',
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
  'GameID?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'Giveaways?': 'number | null',
  'GlobalGameID?': 'number.integer | null',
  'GlobalOpponentID?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'Goals?': 'number | null',
  'GoaltendingGoalsAgainst?': 'number | null',
  'GoaltendingLosses?': 'number | null',
  'GoaltendingMinutes?': 'number.integer | null',
  'GoaltendingOvertimeLosses?': 'number | null',
  'GoaltendingSaves?': 'number | null',
  'GoaltendingSeconds?': 'number.integer | null',
  'GoaltendingShotsAgainst?': 'number | null',
  'GoaltendingShutouts?': 'number | null',
  'GoaltendingWins?': 'number | null',
  'HatTricks?': 'number | null',
  'Hits?': 'number | null',
  'HomeOrAway?': 'string | null',
  'InjuryBodyPart?': 'string | null',
  'InjuryNotes?': 'string | null',
  'InjuryStartDate?': 'string | null',
  'InjuryStatus?': 'string | null',
  'IsGameOver?': 'boolean',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'OpponentPositionRank?': 'number.integer | null',
  'OpponentRank?': 'number.integer | null',
  'PenaltyMinutes?': 'number | null',
  'PlayerID?': 'number.integer | null',
  'PlusMinus?': 'number | null',
  'Position?': 'string | null',
  'PowerPlayAssists?': 'number | null',
  'PowerPlayGoals?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Seconds?': 'number.integer | null',
  'Shifts?': 'number | null',
  'ShootoutGoals?': 'number | null',
  'ShortHandedAssists?': 'number | null',
  'ShortHandedGoals?': 'number | null',
  'ShotsOnGoal?': 'number | null',
  'Started?': 'number.integer | null',
  'StatID?': 'number.integer',
  'Takeaways?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'Updated?': 'string | null',
  'YahooPosition?': 'string | null',
  'YahooSalary?': 'number.integer | null',
})

export type PlayerGameProjection = typeof PlayerGameProjectionSchema.infer

export const StartingGoaltendersSchema = type({
  'AwayGoaltender?': GoaltenderSchema,
  'AwayTeam?': 'string | null',
  'AwayTeamID?': 'number.integer | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'GameID?': 'number.integer',
  'HomeGoaltender?': GoaltenderSchema,
  'HomeTeam?': 'string | null',
  'HomeTeamID?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Status?': 'string | null',
})

export type StartingGoaltenders = typeof StartingGoaltendersSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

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

export const getFormatStartingGoaltendersByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(StartingGoaltendersSchema).array()['~standard'] },
})
