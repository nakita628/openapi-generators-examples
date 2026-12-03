import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TeamSchema = type({
  'Active?': 'boolean',
  'ApRank?': 'number.integer | null',
  'CoachesRank?': 'number.integer | null',
  'Conference?': 'string | null',
  'ConferenceID?': 'number.integer | null',
  'ConferenceLosses?': 'number.integer | null',
  'ConferenceWins?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer',
  'Key?': 'string | null',
  'Losses?': 'number.integer | null',
  'Name?': 'string | null',
  'PlayoffRank?': 'number.integer | null',
  'RankSeason?': 'number.integer | null',
  'RankSeasonType?': 'number.integer | null',
  'RankWeek?': 'number.integer | null',
  'School?': 'string | null',
  'ShortDisplayName?': 'string | null',
  'StadiumID?': 'number.integer',
  'TeamID?': 'number.integer',
  'TeamLogoUrl?': 'string | null',
  'Wins?': 'number.integer | null',
})

export type Team = typeof TeamSchema.infer

export const ConferenceSchema = type({
  'ConferenceID?': 'number.integer',
  'ConferenceName?': 'string | null',
  'DivisionName?': 'string | null',
  'Name?': 'string | null',
  'Teams?': type(TeamSchema).array(),
})

export type Conference = typeof ConferenceSchema.infer

export const PeriodSchema = type({
  'AwayScore?': 'number.integer | null',
  'GameID?': 'number.integer',
  'HomeScore?': 'number.integer | null',
  'Name?': 'string | null',
  'Number?': 'number.integer',
  'PeriodID?': 'number.integer',
})

export type Period = typeof PeriodSchema.infer

export const StadiumSchema = type({
  'Active?': 'boolean',
  'City?': 'string | null',
  'Dome?': 'boolean',
  'GeoLat?': 'number | null',
  'GeoLong?': 'number | null',
  'Name?': 'string | null',
  'StadiumID?': 'number.integer',
  'State?': 'string | null',
})

export type Stadium = typeof StadiumSchema.infer

export const GameSchema = type({
  'Attendance?': 'number.integer | null',
  'AwayPointSpreadPayout?': 'number.integer | null',
  'AwayRotationNumber?': 'number.integer | null',
  'AwayTeam?': 'string | null',
  'AwayTeamID?': 'number.integer',
  'AwayTeamMoneyLine?': 'number.integer | null',
  'AwayTeamName?': 'string | null',
  'AwayTeamScore?': 'number.integer | null',
  'Channel?': 'string | null',
  'Created?': 'string | null',
  'DateTime?': 'string | null',
  'DateTimeUTC?': 'string | null',
  'Day?': 'string | null',
  'Distance?': 'number.integer | null',
  'Down?': 'number.integer | null',
  'GameEndDateTime?': 'string | null',
  'GameID?': 'number.integer',
  'GlobalAwayTeamID?': 'number.integer',
  'GlobalGameID?': 'number.integer',
  'GlobalHomeTeamID?': 'number.integer',
  'HomePointSpreadPayout?': 'number.integer | null',
  'HomeRotationNumber?': 'number.integer | null',
  'HomeTeam?': 'string | null',
  'HomeTeamID?': 'number.integer',
  'HomeTeamMoneyLine?': 'number.integer | null',
  'HomeTeamName?': 'string | null',
  'HomeTeamScore?': 'number.integer | null',
  'IsClosed?': 'boolean',
  'NeutralVenue?': 'boolean | null',
  'OverPayout?': 'number.integer | null',
  'OverUnder?': 'number | null',
  'Period?': 'string | null',
  'Periods?': type(PeriodSchema).array(),
  'PointSpread?': 'number | null',
  'Possession?': 'string | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Stadium?': StadiumSchema,
  'StadiumID?': 'number.integer | null',
  'Status?': 'string | null',
  'TimeRemainingMinutes?': 'number.integer | null',
  'TimeRemainingSeconds?': 'number.integer | null',
  'Title?': 'string | null',
  'UnderPayout?': 'number.integer | null',
  'Updated?': 'string | null',
  'Week?': 'number.integer | null',
  'YardLine?': 'number.integer | null',
  'YardLineTerritory?': 'string | null',
})

export type Game = typeof GameSchema.infer

export const PlayerSchema = type({
  'BirthCity?': 'string | null',
  'BirthState?': 'string | null',
  'Class?': 'string | null',
  'Created?': 'string | null',
  'FirstName?': 'string | null',
  'GlobalTeamID?': 'number.integer | null',
  'Height?': 'number.integer | null',
  'InjuryBodyPart?': 'string | null',
  'InjuryNotes?': 'string | null',
  'InjuryStartDate?': 'string | null',
  'InjuryStatus?': 'string | null',
  'Jersey?': 'number.integer | null',
  'LastName?': 'string | null',
  'PlayerID?': 'number.integer',
  'Position?': 'string | null',
  'PositionCategory?': 'string | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'Updated?': 'string | null',
  'Weight?': 'number.integer | null',
})

export type Player = typeof PlayerSchema.infer

export const SeasonSchema = type({
  'ApiSeason?': 'string | null',
  'ApiWeek?': 'number.integer | null',
  'Description?': 'string | null',
  'EndYear?': 'number.integer',
  'Season?': 'number.integer',
  'StartYear?': 'number.integer',
})

export type Season = typeof SeasonSchema.infer

export const TeamGameSchema = type({
  'AssistedTackles?': 'number | null',
  'Created?': 'string | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'ExtraPointsAttempted?': 'number | null',
  'ExtraPointsMade?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FieldGoalPercentage?': 'number | null',
  'FieldGoalsAttempted?': 'number | null',
  'FieldGoalsLongestMade?': 'number | null',
  'FieldGoalsMade?': 'number | null',
  'FirstDowns?': 'number.integer | null',
  'FourthDownAttempts?': 'number.integer | null',
  'FourthDownConversions?': 'number.integer | null',
  'FumbleReturnTouchdowns?': 'number | null',
  'Fumbles?': 'number | null',
  'FumblesLost?': 'number | null',
  'FumblesRecovered?': 'number | null',
  'GameID?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'GlobalGameID?': 'number.integer | null',
  'GlobalOpponentID?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'HomeOrAway?': 'string | null',
  'InterceptionReturnTouchdowns?': 'number | null',
  'InterceptionReturnYards?': 'number | null',
  'Interceptions?': 'number | null',
  'IsGameOver?': 'boolean',
  'KickReturnLong?': 'number | null',
  'KickReturnTouchdowns?': 'number | null',
  'KickReturnYards?': 'number | null',
  'KickReturnYardsPerAttempt?': 'number | null',
  'KickReturns?': 'number | null',
  'Name?': 'string | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'OpponentScore?': 'number.integer | null',
  'PassesDefended?': 'number | null',
  'PassingAttempts?': 'number | null',
  'PassingCompletionPercentage?': 'number | null',
  'PassingCompletions?': 'number | null',
  'PassingInterceptions?': 'number | null',
  'PassingRating?': 'number | null',
  'PassingTouchdowns?': 'number | null',
  'PassingYards?': 'number | null',
  'PassingYardsPerAttempt?': 'number | null',
  'PassingYardsPerCompletion?': 'number | null',
  'Penalties?': 'number.integer | null',
  'PenaltyYards?': 'number.integer | null',
  'PuntAverage?': 'number | null',
  'PuntLong?': 'number | null',
  'PuntReturnLong?': 'number | null',
  'PuntReturnTouchdowns?': 'number | null',
  'PuntReturnYards?': 'number | null',
  'PuntReturnYardsPerAttempt?': 'number | null',
  'PuntReturns?': 'number | null',
  'PuntYards?': 'number | null',
  'Punts?': 'number | null',
  'QuarterbackHurries?': 'number | null',
  'ReceivingLong?': 'number | null',
  'ReceivingTouchdowns?': 'number | null',
  'ReceivingYards?': 'number | null',
  'ReceivingYardsPerReception?': 'number | null',
  'Receptions?': 'number | null',
  'RushingAttempts?': 'number | null',
  'RushingLong?': 'number | null',
  'RushingTouchdowns?': 'number | null',
  'RushingYards?': 'number | null',
  'RushingYardsPerAttempt?': 'number | null',
  'Sacks?': 'number | null',
  'Score?': 'number.integer | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'SoloTackles?': 'number | null',
  'StatID?': 'number.integer',
  'TacklesForLoss?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'ThirdDownAttempts?': 'number.integer | null',
  'ThirdDownConversions?': 'number.integer | null',
  'TimeOfPossessionMinutes?': 'number.integer | null',
  'TimeOfPossessionSeconds?': 'number.integer | null',
  'Updated?': 'string | null',
  'Week?': 'number.integer | null',
})

export type TeamGame = typeof TeamGameSchema.infer

export const TeamSeasonSchema = type({
  'AssistedTackles?': 'number | null',
  'ConferenceLosses?': 'number.integer | null',
  'ConferencePointsAgainst?': 'number.integer | null',
  'ConferencePointsFor?': 'number.integer | null',
  'ConferenceRank?': 'number.integer | null',
  'ConferenceWins?': 'number.integer | null',
  'Created?': 'string | null',
  'DivisionRank?': 'number.integer | null',
  'ExtraPointsAttempted?': 'number | null',
  'ExtraPointsMade?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FieldGoalPercentage?': 'number | null',
  'FieldGoalsAttempted?': 'number | null',
  'FieldGoalsLongestMade?': 'number | null',
  'FieldGoalsMade?': 'number | null',
  'FirstDowns?': 'number.integer | null',
  'FourthDownAttempts?': 'number.integer | null',
  'FourthDownConversions?': 'number.integer | null',
  'FumbleReturnTouchdowns?': 'number | null',
  'Fumbles?': 'number | null',
  'FumblesLost?': 'number | null',
  'FumblesRecovered?': 'number | null',
  'Games?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'HomeLosses?': 'number.integer | null',
  'HomeWins?': 'number.integer | null',
  'InterceptionReturnTouchdowns?': 'number | null',
  'InterceptionReturnYards?': 'number | null',
  'Interceptions?': 'number | null',
  'KickReturnLong?': 'number | null',
  'KickReturnTouchdowns?': 'number | null',
  'KickReturnYards?': 'number | null',
  'KickReturnYardsPerAttempt?': 'number | null',
  'KickReturns?': 'number | null',
  'Losses?': 'number.integer | null',
  'Name?': 'string | null',
  'OpponentScore?': 'number.integer | null',
  'PassesDefended?': 'number | null',
  'PassingAttempts?': 'number | null',
  'PassingCompletionPercentage?': 'number | null',
  'PassingCompletions?': 'number | null',
  'PassingInterceptions?': 'number | null',
  'PassingRating?': 'number | null',
  'PassingTouchdowns?': 'number | null',
  'PassingYards?': 'number | null',
  'PassingYardsPerAttempt?': 'number | null',
  'PassingYardsPerCompletion?': 'number | null',
  'Penalties?': 'number.integer | null',
  'PenaltyYards?': 'number.integer | null',
  'PointsAgainst?': 'number.integer | null',
  'PointsFor?': 'number.integer | null',
  'PuntAverage?': 'number | null',
  'PuntLong?': 'number | null',
  'PuntReturnLong?': 'number | null',
  'PuntReturnTouchdowns?': 'number | null',
  'PuntReturnYards?': 'number | null',
  'PuntReturnYardsPerAttempt?': 'number | null',
  'PuntReturns?': 'number | null',
  'PuntYards?': 'number | null',
  'Punts?': 'number | null',
  'QuarterbackHurries?': 'number | null',
  'ReceivingLong?': 'number | null',
  'ReceivingTouchdowns?': 'number | null',
  'ReceivingYards?': 'number | null',
  'ReceivingYardsPerReception?': 'number | null',
  'Receptions?': 'number | null',
  'RoadLosses?': 'number.integer | null',
  'RoadWins?': 'number.integer | null',
  'RushingAttempts?': 'number | null',
  'RushingLong?': 'number | null',
  'RushingTouchdowns?': 'number | null',
  'RushingYards?': 'number | null',
  'RushingYardsPerAttempt?': 'number | null',
  'Sacks?': 'number | null',
  'Score?': 'number.integer | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'SoloTackles?': 'number | null',
  'StatID?': 'number.integer',
  'Streak?': 'number.integer | null',
  'TacklesForLoss?': 'number | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'ThirdDownAttempts?': 'number.integer | null',
  'ThirdDownConversions?': 'number.integer | null',
  'TimeOfPossessionMinutes?': 'number.integer | null',
  'TimeOfPossessionSeconds?': 'number.integer | null',
  'Updated?': 'string | null',
  'Wins?': 'number.integer | null',
})

export type TeamSeason = typeof TeamSeasonSchema.infer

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

export const getFormatCurrentSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type('number.integer')['~standard'] },
})

export const getFormatCurrentSeasonDetailsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': SeasonSchema['~standard'] },
})

export const getFormatCurrentSeasonTypeHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type('string | null')['~standard'] },
})

export const getFormatCurrentWeekHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type('number.integer | null')['~standard'] },
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(GameSchema).array()['~standard'] },
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(GameSchema).array()['~standard'] },
})

export const getFormatGamesByWeekSeasonWeekHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })['~standard'],
  },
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
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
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

export const getFormatTeamGameStatsByWeekSeasonWeekHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", season: 'string', week: 'string' })['~standard'],
  },
  response: { '~standard': type(TeamGameSchema).array()['~standard'] },
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(TeamSeasonSchema).array()['~standard'] },
})

export const getFormatTeamsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})
