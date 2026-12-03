import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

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
}).configure({ ref: 'DfsSlatePlayer' })

export type DfsSlatePlayer = typeof DfsSlatePlayerSchema.infer

export const RoundSchema = type({
  'Day?': 'string | null',
  'Number?': 'number.integer | null',
  'RoundID?': 'number.integer',
  'TournamentID?': 'number.integer',
}).configure({ ref: 'Round' })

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
}).configure({ ref: 'Tournament' })

export type Tournament = typeof TournamentSchema.infer

export const DfsSlateTournamentSchema = type({
  'OperatorTournamentID?': 'number.integer | null',
  'RemovedByOperator?': 'boolean | null',
  'SlateID?': 'number.integer',
  'SlateTournamentID?': 'number.integer',
  'Tournament?': TournamentSchema,
  'TournamentID?': 'number.integer | null',
}).configure({ ref: 'DfsSlateTournament' })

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
}).configure({ ref: 'DfsSlate' })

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
}).configure({ ref: 'Injury' })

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
}).configure({ ref: 'PlayerHole' })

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
}).configure({ ref: 'PlayerRound' })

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
}).configure({ ref: 'PlayerTournament' })

export type PlayerTournament = typeof PlayerTournamentSchema.infer

export const LeaderboardSchema = type({
  'Players?': type(PlayerTournamentSchema).array(),
  'Tournament?': TournamentSchema,
}).configure({ ref: 'Leaderboard' })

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
}).configure({ ref: 'News' })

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
}).configure({ ref: 'Player' })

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
}).configure({ ref: 'PlayerSeason' })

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
}).configure({ ref: 'PlayerTournamentProjection' })

export type PlayerTournamentProjection = typeof PlayerTournamentProjectionSchema.infer

export const SeasonSchema = type({
  'Description?': 'string | null',
  'EndDate?': 'string | null',
  'SeasonID?': 'number.integer',
  'StartDate?': 'string | null',
}).configure({ ref: 'Season' })

export type Season = typeof SeasonSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
