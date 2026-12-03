import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DfsSlatePlayerSchema = type({
  'OperatorPlayerID?': 'string | null',
  'OperatorPlayerName?': 'string | null',
  'OperatorPosition?': 'string | null',
  'OperatorRosterSlots?': type('string | null').array(),
  'OperatorSalary?': 'number.integer | null',
  'OperatorSlatePlayerID?': 'string | null',
  'PlayerID?': 'number.integer | null',
  'PlayerTournamentProjectionID?': 'number.integer | null',
  'RemovedByOperator?': 'boolean | null',
  'SlateID?': 'number.integer',
  'SlatePlayerID?': 'number.integer',
  'SlateTournamentID?': 'number.integer | null',
})

export type DfsSlatePlayer = typeof DfsSlatePlayerSchema.infer

export const RoundSchema = type({
  'Day?': 'string | null',
  'Number?': 'number.integer | null',
  'RoundID?': 'number.integer',
  'TournamentID?': 'number.integer',
})

export type Round = typeof RoundSchema.infer

export const TournamentSchema = type({
  'Canceled?': 'boolean | null',
  'City?': 'string | null',
  'Country?': 'string | null',
  'Covered?': 'boolean | null',
  'EndDate?': 'string | null',
  'Format?': 'string | null',
  'IsInProgress?': 'boolean',
  'IsOver?': 'boolean',
  'Location?': 'string | null',
  'Name?': 'string | null',
  'Par?': 'number.integer | null',
  'Purse?': 'number | null',
  'Rounds?': type(RoundSchema).array(),
  'SportRadarTournamentID?': 'string | null',
  'StartDate?': 'string | null',
  'StartDateTime?': 'string | null',
  'State?': 'string | null',
  'TimeZone?': 'string | null',
  'TournamentID?': 'number.integer',
  'Venue?': 'string | null',
  'Yards?': 'number.integer | null',
  'ZipCode?': 'string | null',
})

export type Tournament = typeof TournamentSchema.infer

export const DfsSlateTournamentSchema = type({
  'OperatorTournamentID?': 'number.integer | null',
  'RemovedByOperator?': 'boolean | null',
  'SlateID?': 'number.integer',
  'SlateTournamentID?': 'number.integer',
  'Tournament?': TournamentSchema,
  'TournamentID?': 'number.integer | null',
})

export type DfsSlateTournament = typeof DfsSlateTournamentSchema.infer

export const DfsSlateSchema = type({
  'DfsSlatePlayers?': type(DfsSlatePlayerSchema).array(),
  'DfsSlateTournaments?': type(DfsSlateTournamentSchema).array(),
  'IsMultiDaySlate?': 'boolean | null',
  'NumberOfTournaments?': 'number.integer | null',
  'Operator?': 'string | null',
  'OperatorDay?': 'string | null',
  'OperatorGameType?': 'string | null',
  'OperatorName?': 'string | null',
  'OperatorSlateID?': 'number.integer | null',
  'OperatorStartTime?': 'string | null',
  'RemovedByOperator?': 'boolean | null',
  'SlateID?': 'number.integer',
  'SlateRosterSlots?': type('string | null').array(),
})

export type DfsSlate = typeof DfsSlateSchema.infer

export const InjurySchema = type({
  'Active?': 'boolean',
  'BodyPart?': 'string | null',
  'ExpectedReturn?': 'string | null',
  'InjuryID?': 'number.integer',
  'Name?': 'string | null',
  'PlayerID?': 'number.integer',
  'StartDate?': 'string | null',
  'Status?': 'string | null',
})

export type Injury = typeof InjurySchema.infer

export const PlayerHoleSchema = type({
  'Birdie?': 'boolean',
  'Bogey?': 'boolean',
  'DoubleBogey?': 'boolean',
  'DoubleEagle?': 'boolean',
  'Eagle?': 'boolean',
  'HoleInOne?': 'boolean',
  'IsPar?': 'boolean',
  'Number?': 'number.integer | null',
  'Par?': 'number.integer | null',
  'PlayerRoundID?': 'number.integer',
  'Score?': 'number.integer | null',
  'ToPar?': 'number.integer | null',
  'WorseThanDoubleBogey?': 'boolean',
})

export type PlayerHole = typeof PlayerHoleSchema.infer

export const PlayerRoundSchema = type({
  'BackNineStart?': 'boolean | null',
  'Birdies?': 'number.integer | null',
  'BogeyFree?': 'boolean',
  'Bogeys?': 'number.integer | null',
  'BounceBackCount?': 'number | null',
  'ConsecutiveBirdieOrBetterCount?': 'number | null',
  'Day?': 'string | null',
  'DoubleBogeys?': 'number.integer | null',
  'DoubleEagles?': 'number.integer | null',
  'Eagles?': 'number.integer | null',
  'HoleInOnes?': 'number.integer | null',
  'Holes?': type(PlayerHoleSchema).array(),
  'IncludesFiveOrMoreBirdiesOrBetter?': 'boolean',
  'IncludesStreakOfFiveBirdiesOrBetter?': 'boolean',
  'IncludesStreakOfFourBirdiesOrBetter?': 'boolean',
  'IncludesStreakOfSixBirdiesOrBetter?': 'boolean',
  'IncludesStreakOfThreeBirdiesOrBetter?': 'boolean',
  'LongestBirdieOrBetterStreak?': 'number | null',
  'Number?': 'number.integer | null',
  'Par?': 'number.integer | null',
  'Pars?': 'number.integer | null',
  'PlayerRoundID?': 'number.integer',
  'PlayerTournamentID?': 'number.integer',
  'Score?': 'number.integer | null',
  'TeeTime?': 'string | null',
  'TripleBogeys?': 'number.integer | null',
  'WorseThanDoubleBogey?': 'number.integer | null',
  'WorseThanTripleBogey?': 'number.integer | null',
})

export type PlayerRound = typeof PlayerRoundSchema.infer

export const PlayerTournamentSchema = type({
  'Birdies?': 'number | null',
  'BogeyFreeRounds?': 'number | null',
  'Bogeys?': 'number | null',
  'BounceBackCount?': 'number | null',
  'ConsecutiveBirdieOrBetterCount?': 'number | null',
  'Country?': 'string | null',
  'DoubleBogeys?': 'number | null',
  'DoubleEagles?': 'number | null',
  'DraftKingsSalary?': 'number.integer | null',
  'Eagles?': 'number | null',
  'Earnings?': 'number | null',
  'FanDuelSalary?': 'number.integer | null',
  'FantasyDraftSalary?': 'number.integer | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsFantasyDraft?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FedExPoints?': 'number.integer | null',
  'HoleInOnes?': 'number | null',
  'IsAlternate?': 'boolean | null',
  'IsWithdrawn?': 'boolean',
  'MadeCut?': 'number | null',
  'MadeCutDidNotFinish?': 'boolean | null',
  'Name?': 'string | null',
  'OddsToWin?': 'number | null',
  'OddsToWinDescription?': 'string | null',
  'Pars?': 'number | null',
  'PlayerID?': 'number.integer',
  'PlayerTournamentID?': 'number.integer',
  'Rank?': 'number.integer | null',
  'Rounds?': type(PlayerRoundSchema).array(),
  'RoundsUnderSeventy?': 'number | null',
  'RoundsWithFiveOrMoreBirdiesOrBetter?': 'number | null',
  'StreaksOfFiveBirdiesOrBetter?': 'number | null',
  'StreaksOfFourBirdiesOrBetter?': 'number | null',
  'StreaksOfSixBirdiesOrBetter?': 'number | null',
  'StreaksOfThreeBirdiesOrBetter?': 'number | null',
  'TeeTime?': 'string | null',
  'TotalScore?': 'number | null',
  'TotalStrokes?': 'number | null',
  'TotalThrough?': 'number.integer | null',
  'TournamentID?': 'number.integer',
  'TournamentStatus?': 'string | null',
  'TripleBogeys?': 'number | null',
  'Win?': 'number | null',
  'WorseThanDoubleBogey?': 'number | null',
  'WorseThanTripleBogey?': 'number | null',
})

export type PlayerTournament = typeof PlayerTournamentSchema.infer

export const LeaderboardSchema = type({
  'Players?': type(PlayerTournamentSchema).array(),
  'Tournament?': TournamentSchema,
})

export type Leaderboard = typeof LeaderboardSchema.infer

export const NewsSchema = type({
  'Author?': 'string | null',
  'Categories?': 'string | null',
  'Content?': 'string | null',
  'NewsID?': 'number.integer',
  'OriginalSource?': 'string | null',
  'OriginalSourceUrl?': 'string | null',
  'PlayerID?': 'number.integer | null',
  'Source?': 'string | null',
  'TermsOfUse?': 'string | null',
  'Title?': 'string | null',
  'Updated?': 'string | null',
  'Url?': 'string | null',
})

export type News = typeof NewsSchema.infer

export const PlayerSchema = type({
  'BirthCity?': 'string | null',
  'BirthDate?': 'string | null',
  'BirthState?': 'string | null',
  'College?': 'string | null',
  'Country?': 'string | null',
  'DraftKingsName?': 'string | null',
  'DraftKingsPlayerID?': 'number.integer | null',
  'FanDuelName?': 'string | null',
  'FanDuelPlayerID?': 'number.integer | null',
  'FantasyAlarmPlayerID?': 'number.integer | null',
  'FantasyDraftName?': 'string | null',
  'FantasyDraftPlayerID?': 'number.integer | null',
  'FirstName?': 'string | null',
  'LastName?': 'string | null',
  'PgaDebut?': 'number.integer | null',
  'PgaTourPlayerID?': 'number.integer | null',
  'PhotoUrl?': 'string | null',
  'PlayerID?': 'number.integer',
  'RotoWirePlayerID?': 'number.integer | null',
  'RotoworldPlayerID?': 'number.integer | null',
  'SportRadarPlayerID?': 'string | null',
  'Swings?': 'string | null',
  'Weight?': 'number.integer | null',
  'YahooPlayerID?': 'number.integer | null',
})

export type Player = typeof PlayerSchema.infer

export const PlayerSeasonSchema = type({
  'AveragePoints?': 'number | null',
  'Events?': 'number.integer | null',
  'Name?': 'string | null',
  'PlayerID?': 'number.integer',
  'PlayerSeasonID?': 'number.integer',
  'PointsGained?': 'number | null',
  'PointsLost?': 'number | null',
  'Season?': 'number.integer',
  'TotalPoints?': 'number | null',
  'WorldGolfRank?': 'number.integer | null',
  'WorldGolfRankLastWeek?': 'number.integer | null',
})

export type PlayerSeason = typeof PlayerSeasonSchema.infer

export const PlayerTournamentProjectionSchema = type({
  'Birdies?': 'number | null',
  'BogeyFreeRounds?': 'number | null',
  'Bogeys?': 'number | null',
  'BounceBackCount?': 'number | null',
  'ConsecutiveBirdieOrBetterCount?': 'number | null',
  'Country?': 'string | null',
  'DoubleBogeys?': 'number | null',
  'DoubleEagles?': 'number | null',
  'DraftKingsSalary?': 'number.integer | null',
  'Eagles?': 'number | null',
  'Earnings?': 'number | null',
  'FanDuelSalary?': 'number.integer | null',
  'FantasyDraftSalary?': 'number.integer | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsFantasyDraft?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FedExPoints?': 'number.integer | null',
  'HoleInOnes?': 'number | null',
  'IsAlternate?': 'boolean | null',
  'IsWithdrawn?': 'boolean',
  'MadeCut?': 'number | null',
  'MadeCutDidNotFinish?': 'boolean | null',
  'Name?': 'string | null',
  'OddsToWin?': 'number | null',
  'OddsToWinDescription?': 'string | null',
  'Pars?': 'number | null',
  'PlayerID?': 'number.integer',
  'PlayerTournamentID?': 'number.integer',
  'Rank?': 'number.integer | null',
  'Rounds?': type(PlayerRoundSchema).array(),
  'RoundsUnderSeventy?': 'number | null',
  'RoundsWithFiveOrMoreBirdiesOrBetter?': 'number | null',
  'StreaksOfFiveBirdiesOrBetter?': 'number | null',
  'StreaksOfFourBirdiesOrBetter?': 'number | null',
  'StreaksOfSixBirdiesOrBetter?': 'number | null',
  'StreaksOfThreeBirdiesOrBetter?': 'number | null',
  'TeeTime?': 'string | null',
  'TotalScore?': 'number | null',
  'TotalStrokes?': 'number | null',
  'TotalThrough?': 'number.integer | null',
  'TournamentID?': 'number.integer',
  'TournamentStatus?': 'string | null',
  'TripleBogeys?': 'number | null',
  'Win?': 'number | null',
  'WorseThanDoubleBogey?': 'number | null',
  'WorseThanTripleBogey?': 'number | null',
})

export type PlayerTournamentProjection = typeof PlayerTournamentProjectionSchema.infer

export const SeasonSchema = type({
  'Description?': 'string | null',
  'EndDate?': 'string | null',
  'SeasonID?': 'number.integer',
  'StartDate?': 'string | null',
})

export type Season = typeof SeasonSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatCurrentSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': SeasonSchema['~standard'] },
})

export const getFormatDfsSlatesByTournamentTournamentidHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", tournamentid: 'string' })['~standard'] },
  response: { '~standard': type(DfsSlateSchema).array()['~standard'] },
})

export const getFormatInjuriesHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(InjurySchema).array()['~standard'] },
})

export const getFormatInjuriesByHistoricalHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(InjurySchema).array()['~standard'] },
})

export const getFormatLeaderboardTournamentidHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", tournamentid: 'string' })['~standard'] },
  response: { '~standard': LeaderboardSchema['~standard'] },
})

export const getFormatNewsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(NewsSchema).array()['~standard'] },
})

export const getFormatNewsByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(NewsSchema).array()['~standard'] },
})

export const getFormatNewsByPlayerIDPlayeridHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", playerid: 'string' })['~standard'] },
  response: { '~standard': type(NewsSchema).array()['~standard'] },
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", playerid: 'string' })['~standard'] },
  response: { '~standard': PlayerSchema['~standard'] },
})

export const getFormatPlayerSeasonStatsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(PlayerSeasonSchema).array()['~standard'] },
})

export const getFormatPlayerTournamentProjectionStatsTournamentidHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", tournamentid: 'string' })['~standard'] },
  response: { '~standard': type(PlayerTournamentProjectionSchema).array()['~standard'] },
})

export const getFormatPlayerTournamentStatsByPlayerTournamentidPlayeridHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", tournamentid: 'string', playerid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': PlayerTournamentSchema['~standard'] },
})

export const getFormatPlayersHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
})

export const getFormatTournamentsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(TournamentSchema).array()['~standard'] },
})

export const getFormatTournamentsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(TournamentSchema).array()['~standard'] },
})
