import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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

export const PlayerGameSchema = type({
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

export type PlayerGame = typeof PlayerGameSchema.infer

export const TeamGameSchema = type({
  'Assists?': 'number | null',
  'AssistsPercentage?': 'number | null',
  'BlockedShots?': 'number | null',
  'BlocksPercentage?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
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
  'GameID?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'GlobalGameID?': 'number.integer | null',
  'GlobalOpponentID?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'HomeOrAway?': 'string | null',
  'IsClosed?': 'boolean',
  'IsGameOver?': 'boolean',
  'LineupConfirmed?': 'boolean | null',
  'LineupStatus?': 'string | null',
  'Losses?': 'number.integer | null',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'PersonalFouls?': 'number | null',
  'PlayerEfficiencyRating?': 'number | null',
  'PlusMinus?': 'number | null',
  'Points?': 'number | null',
  'Possessions?': 'number | null',
  'Rebounds?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Seconds?': 'number.integer | null',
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
  'Wins?': 'number.integer | null',
})

export type TeamGame = typeof TeamGameSchema.infer

export const BoxScoreSchema = type({
  'Game?': GameSchema,
  'PlayerGames?': type(PlayerGameSchema).array(),
  'Quarters?': type(QuarterSchema).array(),
  'TeamGames?': type(TeamGameSchema).array(),
})

export type BoxScore = typeof BoxScoreSchema.infer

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

export const NewsSchema = type({
  'Author?': 'string | null',
  'Categories?': 'string | null',
  'Content?': 'string | null',
  'NewsID?': 'number.integer',
  'OriginalSource?': 'string | null',
  'OriginalSourceUrl?': 'string | null',
  'PlayerID?': 'number.integer | null',
  'PlayerID2?': 'number.integer | null',
  'Source?': 'string | null',
  'Team?': 'string | null',
  'Team2?': 'string | null',
  'TeamID?': 'number.integer | null',
  'TeamID2?': 'number.integer | null',
  'TermsOfUse?': 'string | null',
  'TimeAgo?': 'string | null',
  'Title?': 'string | null',
  'Updated?': 'string | null',
  'Url?': 'string | null',
})

export type News = typeof NewsSchema.infer

export const OpponentSeasonSchema = type({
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
  'Losses?': 'number.integer | null',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'OpponentPosition?': 'string | null',
  'PersonalFouls?': 'number | null',
  'PlayerEfficiencyRating?': 'number | null',
  'PlusMinus?': 'number | null',
  'Points?': 'number | null',
  'Possessions?': 'number | null',
  'Rebounds?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Seconds?': 'number.integer | null',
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
  'Wins?': 'number.integer | null',
})

export type OpponentSeason = typeof OpponentSeasonSchema.infer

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

export const PlayerInfoSchema = type({
  'Name?': 'string | null',
  'PlayerID?': 'number.integer',
  'Position?': 'string | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
})

export type PlayerInfo = typeof PlayerInfoSchema.infer

export const PlayerSeasonSchema = type({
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

export type PlayerSeason = typeof PlayerSeasonSchema.infer

export const SeasonSchema = type({
  'ApiSeason?': 'string | null',
  'Description?': 'string | null',
  'EndYear?': 'number.integer',
  'PostSeasonStartDate?': 'string | null',
  'RegularSeasonStartDate?': 'string | null',
  'Season?': 'number.integer',
  'SeasonType?': 'string | null',
  'StartYear?': 'number.integer',
})

export type Season = typeof SeasonSchema.infer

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

export const StandingSchema = type({
  'AwayLosses?': 'number.integer | null',
  'AwayWins?': 'number.integer | null',
  'City?': 'string | null',
  'Conference?': 'string | null',
  'ConferenceLosses?': 'number.integer | null',
  'ConferenceRank?': 'number.integer | null',
  'ConferenceWins?': 'number.integer | null',
  'Division?': 'string | null',
  'DivisionLosses?': 'number.integer | null',
  'DivisionRank?': 'number.integer | null',
  'DivisionWins?': 'number.integer | null',
  'GamesBack?': 'number | null',
  'GlobalTeamID?': 'number.integer | null',
  'HomeLosses?': 'number.integer | null',
  'HomeWins?': 'number.integer | null',
  'Key?': 'string | null',
  'LastTenLosses?': 'number.integer | null',
  'LastTenWins?': 'number.integer | null',
  'Losses?': 'number.integer | null',
  'Name?': 'string | null',
  'Percentage?': 'number | null',
  'PointsPerGameAgainst?': 'number | null',
  'PointsPerGameFor?': 'number | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Streak?': 'number.integer | null',
  'StreakDescription?': 'string | null',
  'TeamID?': 'number.integer',
  'Wins?': 'number.integer | null',
})

export type Standing = typeof StandingSchema.infer

export const TeamSchema = type({
  'Active?': 'boolean',
  'City?': 'string | null',
  'Conference?': 'string | null',
  'Division?': 'string | null',
  'GlobalTeamID?': 'number.integer',
  'Key?': 'string | null',
  'LeagueID?': 'number.integer | null',
  'Name?': 'string | null',
  'NbaDotComTeamID?': 'number.integer | null',
  'PrimaryColor?': 'string | null',
  'QuaternaryColor?': 'string | null',
  'SecondaryColor?': 'string | null',
  'StadiumID?': 'number.integer | null',
  'TeamID?': 'number.integer',
  'TertiaryColor?': 'string | null',
  'WikipediaLogoUrl?': 'string | null',
  'WikipediaWordMarkUrl?': 'string | null',
})

export type Team = typeof TeamSchema.infer

export const TeamSeasonSchema = type({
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
  'Losses?': 'number.integer | null',
  'Minutes?': 'number.integer | null',
  'Name?': 'string | null',
  'OffensiveRebounds?': 'number | null',
  'OffensiveReboundsPercentage?': 'number | null',
  'OpponentPosition?': 'string | null',
  'OpponentStat?': OpponentSeasonSchema,
  'PersonalFouls?': 'number | null',
  'PlayerEfficiencyRating?': 'number | null',
  'PlusMinus?': 'number | null',
  'Points?': 'number | null',
  'Possessions?': 'number | null',
  'Rebounds?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Seconds?': 'number.integer | null',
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
  'Wins?': 'number.integer | null',
})

export type TeamSeason = typeof TeamSeasonSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAllStarsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(PlayerInfoSchema).array()['~standard'] },
})

export const getFormatAllTeamsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})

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

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(DfsSlateSchema).array()['~standard'] },
})

export const getFormatFreeAgentsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(PlayerSchema).array()['~standard'] },
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(GameSchema).array()['~standard'] },
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", date: 'string' })['~standard'] },
  response: { '~standard': type(GameSchema).array()['~standard'] },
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
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(StadiumSchema).array()['~standard'] },
})

export const getFormatStandingsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(StandingSchema).array()['~standard'] },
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

export const getFormatTeamStatsAllowedByPositionSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(TeamSeasonSchema).array()['~standard'] },
})

export const getFormatTeamsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})
