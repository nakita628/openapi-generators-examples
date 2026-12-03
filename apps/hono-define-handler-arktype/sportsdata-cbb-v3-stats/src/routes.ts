import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PeriodSchema = type({
  'AwayScore?': 'number.integer | null',
  'GameID?': 'number.integer',
  'HomeScore?': 'number.integer | null',
  'Name?': 'string | null',
  'Number?': 'number.integer',
  'PeriodID?': 'number.integer',
  'Type?': 'string | null',
})

export type Period = typeof PeriodSchema.infer

export const StadiumSchema = type({
  'Active?': 'boolean',
  'Address?': 'string | null',
  'Capacity?': 'number.integer | null',
  'City?': 'string | null',
  'Country?': 'string | null',
  'GeoLat?': 'number | null',
  'GeoLong?': 'number | null',
  'Name?': 'string | null',
  'StadiumID?': 'number.integer',
  'State?': 'string | null',
  'Zip?': 'string | null',
})

export type Stadium = typeof StadiumSchema.infer

export const GameSchema = type({
  'Attendance?': 'number.integer | null',
  'AwayPointSpreadPayout?': 'number.integer | null',
  'AwayRotationNumber?': 'number.integer | null',
  'AwayTeam?': 'string | null',
  'AwayTeamID?': 'number.integer | null',
  'AwayTeamMoneyLine?': 'number.integer | null',
  'AwayTeamPreviousGameID?': 'number.integer | null',
  'AwayTeamPreviousGlobalGameID?': 'number.integer | null',
  'AwayTeamScore?': 'number.integer | null',
  'AwayTeamSeed?': 'number.integer | null',
  'BottomTeamPreviousGameId?': 'number.integer | null',
  'Bracket?': 'string | null',
  'Channel?': 'string | null',
  'DateTime?': 'string | null',
  'DateTimeUTC?': 'string | null',
  'Day?': 'string | null',
  'GameEndDateTime?': 'string | null',
  'GameID?': 'number.integer',
  'GlobalAwayTeamID?': 'number.integer | null',
  'GlobalGameID?': 'number.integer',
  'GlobalHomeTeamID?': 'number.integer | null',
  'HomePointSpreadPayout?': 'number.integer | null',
  'HomeRotationNumber?': 'number.integer | null',
  'HomeTeam?': 'string | null',
  'HomeTeamID?': 'number.integer | null',
  'HomeTeamMoneyLine?': 'number.integer | null',
  'HomeTeamPreviousGameID?': 'number.integer | null',
  'HomeTeamPreviousGlobalGameID?': 'number.integer | null',
  'HomeTeamScore?': 'number.integer | null',
  'HomeTeamSeed?': 'number.integer | null',
  'IsClosed?': 'boolean',
  'NeutralVenue?': 'boolean | null',
  'OverPayout?': 'number.integer | null',
  'OverUnder?': 'number | null',
  'Period?': 'string | null',
  'Periods?': type(PeriodSchema).array(),
  'PointSpread?': 'number | null',
  'Round?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Stadium?': StadiumSchema,
  'Status?': 'string | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
  'TopTeamPreviousGameId?': 'number.integer | null',
  'TournamentDisplayOrder?': 'number.integer | null',
  'TournamentDisplayOrderForHomeTeam?': 'string | null',
  'TournamentID?': 'number.integer | null',
  'UnderPayout?': 'number.integer | null',
  'Updated?': 'string | null',
})

export type Game = typeof GameSchema.infer

export const PlayerGameSchema = type({
  'Assists?': 'number.integer | null',
  'AssistsPercentage?': 'number | null',
  'BlockedShots?': 'number.integer | null',
  'BlocksPercentage?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DefensiveRebounds?': 'number.integer | null',
  'DefensiveReboundsPercentage?': 'number | null',
  'DraftKingsPosition?': 'string | null',
  'DraftKingsSalary?': 'number.integer | null',
  'EffectiveFieldGoalsPercentage?': 'number | null',
  'FanDuelPosition?': 'string | null',
  'FanDuelSalary?': 'number.integer | null',
  'FantasyDataSalary?': 'number.integer | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldGoalsAttempted?': 'number.integer | null',
  'FieldGoalsMade?': 'number.integer | null',
  'FieldGoalsPercentage?': 'number | null',
  'FreeThrowsAttempted?': 'number.integer | null',
  'FreeThrowsMade?': 'number.integer | null',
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
  'IsGameOver?': 'boolean',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number.integer | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'OpponentPositionRank?': 'number.integer | null',
  'OpponentRank?': 'number.integer | null',
  'PersonalFouls?': 'number.integer | null',
  'PlayerEfficiencyRating?': 'number | null',
  'PlayerID?': 'number.integer | null',
  'Points?': 'number.integer | null',
  'Position?': 'string | null',
  'Rebounds?': 'number.integer | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'StatID?': 'number.integer',
  'Steals?': 'number.integer | null',
  'StealsPercentage?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'ThreePointersAttempted?': 'number.integer | null',
  'ThreePointersMade?': 'number.integer | null',
  'ThreePointersPercentage?': 'number | null',
  'TotalReboundsPercentage?': 'number | null',
  'TrueShootingAttempts?': 'number | null',
  'TrueShootingPercentage?': 'number | null',
  'TurnOversPercentage?': 'number | null',
  'Turnovers?': 'number.integer | null',
  'TwoPointersAttempted?': 'number.integer | null',
  'TwoPointersMade?': 'number.integer | null',
  'TwoPointersPercentage?': 'number | null',
  'Updated?': 'string | null',
  'UsageRatePercentage?': 'number | null',
  'YahooPosition?': 'string | null',
  'YahooSalary?': 'number.integer | null',
})

export type PlayerGame = typeof PlayerGameSchema.infer

export const TeamGameSchema = type({
  'Assists?': 'number.integer | null',
  'AssistsPercentage?': 'number | null',
  'BlockedShots?': 'number.integer | null',
  'BlocksPercentage?': 'number | null',
  'ConferenceLosses?': 'number.integer | null',
  'ConferenceWins?': 'number.integer | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DefensiveRebounds?': 'number.integer | null',
  'DefensiveReboundsPercentage?': 'number | null',
  'EffectiveFieldGoalsPercentage?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldGoalsAttempted?': 'number.integer | null',
  'FieldGoalsMade?': 'number.integer | null',
  'FieldGoalsPercentage?': 'number | null',
  'FreeThrowsAttempted?': 'number.integer | null',
  'FreeThrowsMade?': 'number.integer | null',
  'FreeThrowsPercentage?': 'number | null',
  'GameID?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'GlobalGameID?': 'number.integer | null',
  'GlobalOpponentID?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'HomeOrAway?': 'string | null',
  'IsGameOver?': 'boolean',
  'Losses?': 'number.integer | null',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number.integer | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'PersonalFouls?': 'number.integer | null',
  'PlayerEfficiencyRating?': 'number | null',
  'Points?': 'number.integer | null',
  'Possessions?': 'number | null',
  'Rebounds?': 'number.integer | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'StatID?': 'number.integer',
  'Steals?': 'number.integer | null',
  'StealsPercentage?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'ThreePointersAttempted?': 'number.integer | null',
  'ThreePointersMade?': 'number.integer | null',
  'ThreePointersPercentage?': 'number | null',
  'TotalReboundsPercentage?': 'number | null',
  'TrueShootingAttempts?': 'number | null',
  'TrueShootingPercentage?': 'number | null',
  'TurnOversPercentage?': 'number | null',
  'Turnovers?': 'number.integer | null',
  'TwoPointersAttempted?': 'number.integer | null',
  'TwoPointersMade?': 'number.integer | null',
  'TwoPointersPercentage?': 'number | null',
  'Updated?': 'string | null',
  'UsageRatePercentage?': 'number | null',
  'Wins?': 'number.integer | null',
})

export type TeamGame = typeof TeamGameSchema.infer

export const BoxScoreSchema = type({
  'Game?': GameSchema,
  'Periods?': type(PeriodSchema).array(),
  'PlayerGames?': type(PlayerGameSchema).array(),
  'TeamGames?': type(TeamGameSchema).array(),
})

export type BoxScore = typeof BoxScoreSchema.infer

export const TeamSchema = type({
  'Active?': 'boolean',
  'ApRank?': 'number.integer | null',
  'Conference?': 'string | null',
  'ConferenceID?': 'number.integer | null',
  'ConferenceLosses?': 'number.integer | null',
  'ConferenceWins?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer',
  'Key?': 'string | null',
  'Losses?': 'number.integer | null',
  'Name?': 'string | null',
  'School?': 'string | null',
  'ShortDisplayName?': 'string | null',
  'Stadium?': StadiumSchema,
  'TeamID?': 'number.integer',
  'TeamLogoUrl?': 'string | null',
  'Wins?': 'number.integer | null',
})

export type Team = typeof TeamSchema.infer

export const ConferenceSchema = type({
  'ConferenceID?': 'number.integer',
  'Name?': 'string | null',
  'Teams?': type(TeamSchema).array(),
})

export type Conference = typeof ConferenceSchema.infer

export const PlayerSchema = type({
  'BirthCity?': 'string | null',
  'BirthState?': 'string | null',
  'Class?': 'string | null',
  'FantasyAlarmPlayerID?': 'number.integer | null',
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
  'PlayerID?': 'number.integer',
  'Position?': 'string | null',
  'RotoWirePlayerID?': 'number.integer | null',
  'RotoworldPlayerID?': 'number.integer | null',
  'SportRadarPlayerID?': 'string | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'Weight?': 'number.integer | null',
})

export type Player = typeof PlayerSchema.infer

export const PlayerGameProjectionSchema = type({
  'Assists?': 'number.integer | null',
  'AssistsPercentage?': 'number | null',
  'BlockedShots?': 'number.integer | null',
  'BlocksPercentage?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DefensiveRebounds?': 'number.integer | null',
  'DefensiveReboundsPercentage?': 'number | null',
  'DraftKingsPosition?': 'string | null',
  'DraftKingsSalary?': 'number.integer | null',
  'EffectiveFieldGoalsPercentage?': 'number | null',
  'FanDuelPosition?': 'string | null',
  'FanDuelSalary?': 'number.integer | null',
  'FantasyDataSalary?': 'number.integer | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldGoalsAttempted?': 'number.integer | null',
  'FieldGoalsMade?': 'number.integer | null',
  'FieldGoalsPercentage?': 'number | null',
  'FreeThrowsAttempted?': 'number.integer | null',
  'FreeThrowsMade?': 'number.integer | null',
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
  'IsGameOver?': 'boolean',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number.integer | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'OpponentPositionRank?': 'number.integer | null',
  'OpponentRank?': 'number.integer | null',
  'PersonalFouls?': 'number.integer | null',
  'PlayerEfficiencyRating?': 'number | null',
  'PlayerID?': 'number.integer | null',
  'Points?': 'number.integer | null',
  'Position?': 'string | null',
  'Rebounds?': 'number.integer | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'StatID?': 'number.integer',
  'Steals?': 'number.integer | null',
  'StealsPercentage?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'ThreePointersAttempted?': 'number.integer | null',
  'ThreePointersMade?': 'number.integer | null',
  'ThreePointersPercentage?': 'number | null',
  'TotalReboundsPercentage?': 'number | null',
  'TrueShootingAttempts?': 'number | null',
  'TrueShootingPercentage?': 'number | null',
  'TurnOversPercentage?': 'number | null',
  'Turnovers?': 'number.integer | null',
  'TwoPointersAttempted?': 'number.integer | null',
  'TwoPointersMade?': 'number.integer | null',
  'TwoPointersPercentage?': 'number | null',
  'Updated?': 'string | null',
  'UsageRatePercentage?': 'number | null',
  'YahooPosition?': 'string | null',
  'YahooSalary?': 'number.integer | null',
})

export type PlayerGameProjection = typeof PlayerGameProjectionSchema.infer

export const PlayerSeasonSchema = type({
  'Assists?': 'number.integer | null',
  'AssistsPercentage?': 'number | null',
  'BlockedShots?': 'number.integer | null',
  'BlocksPercentage?': 'number | null',
  'DefensiveRebounds?': 'number.integer | null',
  'DefensiveReboundsPercentage?': 'number | null',
  'EffectiveFieldGoalsPercentage?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldGoalsAttempted?': 'number.integer | null',
  'FieldGoalsMade?': 'number.integer | null',
  'FieldGoalsPercentage?': 'number | null',
  'FreeThrowsAttempted?': 'number.integer | null',
  'FreeThrowsMade?': 'number.integer | null',
  'FreeThrowsPercentage?': 'number | null',
  'Games?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number.integer | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'PersonalFouls?': 'number.integer | null',
  'PlayerEfficiencyRating?': 'number | null',
  'PlayerID?': 'number.integer | null',
  'Points?': 'number.integer | null',
  'Position?': 'string | null',
  'Rebounds?': 'number.integer | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'StatID?': 'number.integer',
  'Steals?': 'number.integer | null',
  'StealsPercentage?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'ThreePointersAttempted?': 'number.integer | null',
  'ThreePointersMade?': 'number.integer | null',
  'ThreePointersPercentage?': 'number | null',
  'TotalReboundsPercentage?': 'number | null',
  'TrueShootingAttempts?': 'number | null',
  'TrueShootingPercentage?': 'number | null',
  'TurnOversPercentage?': 'number | null',
  'Turnovers?': 'number.integer | null',
  'TwoPointersAttempted?': 'number.integer | null',
  'TwoPointersMade?': 'number.integer | null',
  'TwoPointersPercentage?': 'number | null',
  'Updated?': 'string | null',
  'UsageRatePercentage?': 'number | null',
})

export type PlayerSeason = typeof PlayerSeasonSchema.infer

export const SeasonSchema = type({
  'ApiSeason?': 'string | null',
  'Description?': 'string | null',
  'EndYear?': 'number.integer',
  'PostSeasonStartDate?': 'string | null',
  'RegularSeasonStartDate?': 'string | null',
  'Season?': 'number.integer',
  'StartYear?': 'number.integer',
})

export type Season = typeof SeasonSchema.infer

export const TeamSeasonSchema = type({
  'Assists?': 'number.integer | null',
  'AssistsPercentage?': 'number | null',
  'BlockedShots?': 'number.integer | null',
  'BlocksPercentage?': 'number | null',
  'ConferenceLosses?': 'number.integer | null',
  'ConferenceWins?': 'number.integer | null',
  'DefensiveRebounds?': 'number.integer | null',
  'DefensiveReboundsPercentage?': 'number | null',
  'EffectiveFieldGoalsPercentage?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldGoalsAttempted?': 'number.integer | null',
  'FieldGoalsMade?': 'number.integer | null',
  'FieldGoalsPercentage?': 'number | null',
  'FreeThrowsAttempted?': 'number.integer | null',
  'FreeThrowsMade?': 'number.integer | null',
  'FreeThrowsPercentage?': 'number | null',
  'Games?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'Losses?': 'number.integer | null',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number.integer | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'PersonalFouls?': 'number.integer | null',
  'PlayerEfficiencyRating?': 'number | null',
  'Points?': 'number.integer | null',
  'Possessions?': 'number | null',
  'Rebounds?': 'number.integer | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'StatID?': 'number.integer',
  'Steals?': 'number.integer | null',
  'StealsPercentage?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'ThreePointersAttempted?': 'number.integer | null',
  'ThreePointersMade?': 'number.integer | null',
  'ThreePointersPercentage?': 'number | null',
  'TotalReboundsPercentage?': 'number | null',
  'TrueShootingAttempts?': 'number | null',
  'TrueShootingPercentage?': 'number | null',
  'TurnOversPercentage?': 'number | null',
  'Turnovers?': 'number.integer | null',
  'TwoPointersAttempted?': 'number.integer | null',
  'TwoPointersMade?': 'number.integer | null',
  'TwoPointersPercentage?': 'number | null',
  'Updated?': 'string | null',
  'UsageRatePercentage?': 'number | null',
  'Wins?': 'number.integer | null',
})

export type TeamSeason = typeof TeamSeasonSchema.infer

export const TournamentSchema = type({
  'Games?': type(GameSchema).array(),
  'LeftBottomBracketConference?': 'string | null',
  'LeftTopBracketConference?': 'string | null',
  'Location?': 'string | null',
  'Name?': 'string | null',
  'RightBottomBracketConference?': 'string | null',
  'RightTopBracketConference?': 'string | null',
  'Season?': 'number.integer',
  'TournamentID?': 'number.integer',
})

export type Tournament = typeof TournamentSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAreAnyGamesInProgressHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type('boolean')['~standard'] },
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", gameid: 'string' })['~standard'] },
  response: { '~standard': BoxScoreSchema['~standard'] },
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(BoxScoreSchema).array()['~standard'] },
})

export const getFormatBoxScoresDeltaDateMinutesHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", date: 'string', minutes: 'string' })['~standard'],
  },
  response: { '~standard': type(BoxScoreSchema).array()['~standard'] },
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': SeasonSchema['~standard'] },
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(GameSchema).array()['~standard'] },
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(GameSchema).array()['~standard'] },
})

export const getFormatInjuredPlayersHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
})

export const getFormatLeagueHierarchyHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(ConferenceSchema).array()['~standard'] },
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", playerid: 'string' })['~standard'] },
  response: { '~standard': PlayerSchema['~standard'] },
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

export const getFormatPlayerGameStatsByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(PlayerGameSchema).array()['~standard'] },
})

export const getFormatPlayerGameStatsByPlayerDatePlayeridHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", date: 'string', playerid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PlayerGameSchema['~standard'] },
})

export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesHandler = defineHandler({
  param: {
    '~standard': type({
      format: "'XML' | 'JSON'",
      season: 'string',
      playerid: 'string',
      numberofgames: 'string',
    })['~standard'],
  },
  response: { '~standard': type(PlayerGameSchema).array()['~standard'] },
})

export const getFormatPlayerSeasonStatsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(PlayerSeasonSchema).array()['~standard'] },
})

export const getFormatPlayerSeasonStatsByPlayerSeasonPlayeridHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", season: 'string', playerid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PlayerSeasonSchema['~standard'] },
})

export const getFormatPlayerSeasonStatsByTeamSeasonTeamHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", season: 'string', team: 'string' })['~standard'],
  },
  response: { '~standard': type(PlayerSeasonSchema).array()['~standard'] },
})

export const getFormatPlayersHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", team: 'string' })['~standard'] },
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
})

export const getFormatStadiumsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(StadiumSchema).array()['~standard'] },
})

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(TeamGameSchema).array()['~standard'] },
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: {
    '~standard': type({
      format: "'XML' | 'JSON'",
      season: 'string',
      teamid: 'string',
      numberofgames: 'string',
    })['~standard'],
  },
  response: { '~standard': type(TeamGameSchema).array()['~standard'] },
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(TeamSeasonSchema).array()['~standard'] },
})

export const getFormatTournamentSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': TournamentSchema['~standard'] },
})

export const getFormatTeamsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})
