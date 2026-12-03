import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PlayoffAggregateScoreSchema = type({
  'Created?': 'string | null',
  'TeamA_AggregateScore?': 'number.integer',
  'TeamA_Id?': 'number.integer',
  'TeamB_AggregateScore?': 'number.integer',
  'TeamB_Id?': 'number.integer',
  'Updated?': 'string | null',
  'WinningTeamId?': 'number.integer',
}).configure({ ref: 'PlayoffAggregateScore' })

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
}).configure({ ref: 'Game' })

export type Game = typeof GameSchema.infer

export const PlayerSeasonSchema = type({
  'Assists?': 'number | null',
  'BlockedShots?': 'number | null',
  'CornersWon?': 'number | null',
  'Crosses?': 'number | null',
  'DefenderCleanSheets?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsMondogoal?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'Fouled?': 'number | null',
  'Fouls?': 'number | null',
  'Games?': 'number.integer | null',
  'GlobalTeamId?': 'number.integer | null',
  'GoalkeeperCleanSheets?': 'number | null',
  'GoalkeeperGoalsAgainst?': 'number | null',
  'GoalkeeperSaves?': 'number | null',
  'GoalkeeperSingleGoalAgainst?': 'number | null',
  'GoalkeeperWins?': 'number | null',
  'Goals?': 'number | null',
  'Interceptions?': 'number | null',
  'LastManTackle?': 'number | null',
  'Minutes?': 'number | null',
  'Name?': 'string | null',
  'Offsides?': 'number | null',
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
  'Tackles?': 'number | null',
  'TacklesWon?': 'number | null',
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'Touches?': 'number | null',
  'Updated?': 'string | null',
  'UpdatedUtc?': 'string | null',
  'YellowCards?': 'number | null',
  'YellowRedCards?': 'number | null',
}).configure({ ref: 'PlayerSeason' })

export type PlayerSeason = typeof PlayerSeasonSchema.infer

export const StandingSchema = type({
  'Draws?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'GoalsAgainst?': 'number.integer | null',
  'GoalsDifferential?': 'number.integer | null',
  'GoalsScored?': 'number.integer | null',
  'Group?': 'string | null',
  'Losses?': 'number.integer | null',
  'Name?': 'string | null',
  'Order?': 'number.integer | null',
  'Points?': 'number.integer | null',
  'RoundId?': 'number.integer',
  'Scope?': 'string | null',
  'ShortName?': 'string | null',
  'StandingId?': 'number.integer',
  'TeamId?': 'number.integer',
  'Wins?': 'number.integer | null',
}).configure({ ref: 'Standing' })

export type Standing = typeof StandingSchema.infer

export const TeamSeasonSchema = type({
  'Assists?': 'number | null',
  'BlockedShots?': 'number | null',
  'CornersWon?': 'number | null',
  'Crosses?': 'number | null',
  'DefenderCleanSheets?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsMondogoal?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'Fouled?': 'number | null',
  'Fouls?': 'number | null',
  'Games?': 'number.integer | null',
  'GlobalTeamId?': 'number.integer | null',
  'GoalkeeperCleanSheets?': 'number | null',
  'GoalkeeperGoalsAgainst?': 'number | null',
  'GoalkeeperSaves?': 'number | null',
  'GoalkeeperSingleGoalAgainst?': 'number | null',
  'GoalkeeperWins?': 'number | null',
  'Goals?': 'number | null',
  'Interceptions?': 'number | null',
  'LastManTackle?': 'number | null',
  'Minutes?': 'number | null',
  'Name?': 'string | null',
  'Offsides?': 'number | null',
  'OpponentScore?': 'number | null',
  'OwnGoals?': 'number | null',
  'Passes?': 'number | null',
  'PassesCompleted?': 'number | null',
  'PenaltiesConceded?': 'number | null',
  'PenaltiesWon?': 'number | null',
  'PenaltyKickGoals?': 'number | null',
  'PenaltyKickMisses?': 'number | null',
  'PenaltyKickSaves?': 'number | null',
  'Possession?': 'number | null',
  'RedCards?': 'number | null',
  'RoundId?': 'number.integer | null',
  'Score?': 'number | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Shots?': 'number | null',
  'ShotsOnGoal?': 'number | null',
  'StatId?': 'number.integer',
  'Tackles?': 'number | null',
  'TacklesWon?': 'number | null',
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'Touches?': 'number | null',
  'Updated?': 'string | null',
  'UpdatedUtc?': 'string | null',
  'YellowCards?': 'number | null',
  'YellowRedCards?': 'number | null',
}).configure({ ref: 'TeamSeason' })

export type TeamSeason = typeof TeamSeasonSchema.infer

export const RoundSchema = type({
  'CurrentRound?': 'boolean',
  'CurrentWeek?': 'number.integer | null',
  'EndDate?': 'string | null',
  'Games?': type(GameSchema).array(),
  'Name?': 'string | null',
  'PlayerSeasons?': type(PlayerSeasonSchema).array(),
  'RoundId?': 'number.integer',
  'Season?': 'number.integer',
  'SeasonId?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Standings?': type(StandingSchema).array(),
  'StartDate?': 'string | null',
  'TeamSeasons?': type(TeamSeasonSchema).array(),
  'Type?': 'string | null',
}).configure({ ref: 'Round' })

export type Round = typeof RoundSchema.infer

export const SeasonSchema = type({
  'CompetitionId?': 'number.integer',
  'CompetitionName?': 'string | null',
  'CurrentSeason?': 'boolean',
  'EndDate?': 'string | null',
  'Name?': 'string | null',
  'Rounds?': type(RoundSchema).array(),
  'Season?': 'number.integer',
  'SeasonId?': 'number.integer',
  'StartDate?': 'string | null',
}).configure({ ref: 'Season' })

export type Season = typeof SeasonSchema.infer

export const CompetitionSchema = type({
  'AreaId?': 'number.integer',
  'AreaName?': 'string | null',
  'CompetitionId?': 'number.integer',
  'Format?': 'string | null',
  'Gender?': 'string | null',
  'Key?': 'string | null',
  'Name?': 'string | null',
  'Seasons?': type(SeasonSchema).array(),
  'Type?': 'string | null',
}).configure({ ref: 'Competition' })

export type Competition = typeof CompetitionSchema.infer

export const AreaSchema = type({
  'AreaId?': 'number.integer',
  'Competitions?': type(CompetitionSchema).array(),
  'CountryCode?': 'string | null',
  'Name?': 'string | null',
}).configure({ ref: 'Area' })

export type Area = typeof AreaSchema.infer

export const BookingSchema = type({
  'BookingId?': 'number.integer',
  'GameId?': 'number.integer',
  'GameMinute?': 'number.integer | null',
  'GameMinuteExtra?': 'number.integer | null',
  'Name?': 'string | null',
  'PlayerId?': 'number.integer | null',
  'TeamId?': 'number.integer',
  'Type?': 'string | null',
}).configure({ ref: 'Booking' })

export type Booking = typeof BookingSchema.infer

export const RefereeSchema = type({
  'FirstName?': 'string | null',
  'LastName?': 'string | null',
  'Nationality?': 'string | null',
  'RefereeId?': 'number.integer',
  'ShortName?': 'string | null',
}).configure({ ref: 'Referee' })

export type Referee = typeof RefereeSchema.infer

export const CoachSchema = type({
  'CoachId?': 'number.integer',
  'FirstName?': 'string | null',
  'LastName?': 'string | null',
  'Nationality?': 'string | null',
  'ShortName?': 'string | null',
}).configure({ ref: 'Coach' })

export type Coach = typeof CoachSchema.infer

export const GoalSchema = type({
  'AssistedByPlayerId1?': 'number.integer | null',
  'AssistedByPlayerId2?': 'number.integer | null',
  'AssistedByPlayerName1?': 'string | null',
  'AssistedByPlayerName2?': 'string | null',
  'GameId?': 'number.integer',
  'GameMinute?': 'number.integer | null',
  'GameMinuteExtra?': 'number.integer | null',
  'GoalId?': 'number.integer',
  'Name?': 'string | null',
  'PlayerId?': 'number.integer | null',
  'TeamId?': 'number.integer',
  'Type?': 'string | null',
}).configure({ ref: 'Goal' })

export type Goal = typeof GoalSchema.infer

export const LineupSchema = type({
  'GameId?': 'number.integer',
  'GameMinute?': 'number.integer | null',
  'GameMinuteExtra?': 'number.integer | null',
  'LineupId?': 'number.integer',
  'Name?': 'string | null',
  'PitchPositionHorizontal?': 'number.integer | null',
  'PitchPositionVertical?': 'number.integer | null',
  'PlayerId?': 'number.integer',
  'Position?': 'string | null',
  'ReplacedPlayerId?': 'number.integer | null',
  'ReplacedPlayerName?': 'string | null',
  'TeamId?': 'number.integer',
  'Type?': 'string | null',
}).configure({ ref: 'Lineup' })

export type Lineup = typeof LineupSchema.infer

export const PenaltyShootoutSchema = type({
  'GameId?': 'number.integer',
  'Name?': 'string | null',
  'Order?': 'number.integer',
  'PenaltyShootoutId?': 'number.integer',
  'PlayerId?': 'number.integer | null',
  'Position?': 'string | null',
  'TeamId?': 'number.integer',
  'Type?': 'string | null',
}).configure({ ref: 'PenaltyShootout' })

export type PenaltyShootout = typeof PenaltyShootoutSchema.infer

export const PlayerGameSchema = type({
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
}).configure({ ref: 'PlayerGame' })

export type PlayerGame = typeof PlayerGameSchema.infer

export const TeamGameSchema = type({
  'Assists?': 'number | null',
  'BlockedShots?': 'number | null',
  'CornersWon?': 'number | null',
  'Crosses?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DefenderCleanSheets?': 'number | null',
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
  'Interceptions?': 'number | null',
  'IsGameOver?': 'boolean',
  'LastManTackle?': 'number | null',
  'Minutes?': 'number | null',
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
  'Possession?': 'number | null',
  'RedCards?': 'number | null',
  'RoundId?': 'number.integer | null',
  'Score?': 'number | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Shots?': 'number | null',
  'ShotsOnGoal?': 'number | null',
  'StatId?': 'number.integer',
  'Tackles?': 'number | null',
  'TacklesWon?': 'number | null',
  'Team?': 'string | null',
  'TeamId?': 'number.integer | null',
  'Touches?': 'number | null',
  'Updated?': 'string | null',
  'UpdatedUtc?': 'string | null',
  'YellowCards?': 'number | null',
  'YellowRedCards?': 'number | null',
}).configure({ ref: 'TeamGame' })

export type TeamGame = typeof TeamGameSchema.infer

export const BoxScoreSchema = type({
  'AdditionalAssistantReferee1?': RefereeSchema,
  'AdditionalAssistantReferee2?': RefereeSchema,
  'AssistantReferee1?': RefereeSchema,
  'AssistantReferee2?': RefereeSchema,
  'AwayTeamCoach?': CoachSchema,
  'Bookings?': type(BookingSchema).array(),
  'FourthReferee?': RefereeSchema,
  'Game?': GameSchema,
  'Goals?': type(GoalSchema).array(),
  'HomeTeamCoach?': CoachSchema,
  'Lineups?': type(LineupSchema).array(),
  'MainReferee?': RefereeSchema,
  'PenaltyShootouts?': type(PenaltyShootoutSchema).array(),
  'PlayerGames?': type(PlayerGameSchema).array(),
  'TeamGames?': type(TeamGameSchema).array(),
  'VideoAssistantReferee?': RefereeSchema,
}).configure({ ref: 'BoxScore' })

export type BoxScore = typeof BoxScoreSchema.infer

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
}).configure({ ref: 'Player' })

export type Player = typeof PlayerSchema.infer

export const TeamDetailSchema = type({
  'Active?': 'boolean',
  'Address?': 'string | null',
  'AreaId?': 'number.integer | null',
  'AreaName?': 'string | null',
  'City?': 'string | null',
  'ClubColor1?': 'string | null',
  'ClubColor2?': 'string | null',
  'ClubColor3?': 'string | null',
  'Email?': 'string | null',
  'Fax?': 'string | null',
  'Founded?': 'number.integer | null',
  'FullName?': 'string | null',
  'Gender?': 'string | null',
  'GlobalTeamId?': 'number.integer',
  'Key?': 'string | null',
  'Name?': 'string | null',
  'Nickname1?': 'string | null',
  'Nickname2?': 'string | null',
  'Nickname3?': 'string | null',
  'Phone?': 'string | null',
  'Players?': type(PlayerSchema).array(),
  'TeamId?': 'number.integer',
  'Type?': 'string | null',
  'VenueId?': 'number.integer | null',
  'VenueName?': 'string | null',
  'Website?': 'string | null',
  'WikipediaLogoUrl?': 'string | null',
  'WikipediaWordMarkUrl?': 'string | null',
  'Zip?': 'string | null',
}).configure({ ref: 'TeamDetail' })

export type TeamDetail = typeof TeamDetailSchema.infer

export const CompetitionDetailSchema = type({
  'AreaId?': 'number.integer',
  'AreaName?': 'string | null',
  'CompetitionId?': 'number.integer',
  'CurrentSeason?': SeasonSchema,
  'Format?': 'string | null',
  'Games?': type(GameSchema).array(),
  'Gender?': 'string | null',
  'Key?': 'string | null',
  'Name?': 'string | null',
  'Seasons?': type(SeasonSchema).array(),
  'Teams?': type(TeamDetailSchema).array(),
  'Type?': 'string | null',
}).configure({ ref: 'CompetitionDetail' })

export type CompetitionDetail = typeof CompetitionDetailSchema.infer

export const DfsSlateGameSchema = type({
  'Game?': GameSchema,
  'GameID?': 'number.integer | null',
  'OperatorGameID?': 'number.integer | null',
  'RemovedByOperator?': 'boolean | null',
  'SlateGameID?': 'number.integer',
  'SlateID?': 'number.integer',
}).configure({ ref: 'DfsSlateGame' })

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
}).configure({ ref: 'DfsSlatePlayer' })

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
}).configure({ ref: 'DfsSlate' })

export type DfsSlate = typeof DfsSlateSchema.infer

export const MembershipSchema = type({
  'Active?': 'boolean',
  'EndDate?': 'string | null',
  'Jersey?': 'number.integer | null',
  'MembershipId?': 'number.integer',
  'PlayerId?': 'number.integer',
  'PlayerName?': 'string | null',
  'StartDate?': 'string | null',
  'TeamArea?': 'string | null',
  'TeamId?': 'number.integer',
  'TeamName?': 'string | null',
  'Updated?': 'string | null',
}).configure({ ref: 'Membership' })

export type Membership = typeof MembershipSchema.infer

export const TeamSchema = type({
  'Active?': 'boolean',
  'Address?': 'string | null',
  'AreaId?': 'number.integer | null',
  'AreaName?': 'string | null',
  'City?': 'string | null',
  'ClubColor1?': 'string | null',
  'ClubColor2?': 'string | null',
  'ClubColor3?': 'string | null',
  'Email?': 'string | null',
  'Fax?': 'string | null',
  'Founded?': 'number.integer | null',
  'FullName?': 'string | null',
  'Gender?': 'string | null',
  'GlobalTeamId?': 'number.integer',
  'Key?': 'string | null',
  'Name?': 'string | null',
  'Nickname1?': 'string | null',
  'Nickname2?': 'string | null',
  'Nickname3?': 'string | null',
  'Phone?': 'string | null',
  'TeamId?': 'number.integer',
  'Type?': 'string | null',
  'VenueId?': 'number.integer | null',
  'VenueName?': 'string | null',
  'Website?': 'string | null',
  'WikipediaLogoUrl?': 'string | null',
  'WikipediaWordMarkUrl?': 'string | null',
  'Zip?': 'string | null',
}).configure({ ref: 'Team' })

export type Team = typeof TeamSchema.infer

export const SeasonTeamSchema = type({
  'Active?': 'boolean',
  'Gender?': 'string | null',
  'SeasonId?': 'number.integer',
  'SeasonTeamId?': 'number.integer',
  'Team?': TeamSchema,
  'TeamId?': 'number.integer',
  'TeamName?': 'string | null',
  'Type?': 'string | null',
}).configure({ ref: 'SeasonTeam' })

export type SeasonTeam = typeof SeasonTeamSchema.infer

export const VenueSchema = type({
  'Address?': 'string | null',
  'Capacity?': 'number.integer | null',
  'City?': 'string | null',
  'Country?': 'string | null',
  'GeoLat?': 'number | null',
  'GeoLong?': 'number | null',
  'Name?': 'string | null',
  'Nickname1?': 'string | null',
  'Nickname2?': 'string | null',
  'Open?': 'boolean',
  'Opened?': 'number.integer | null',
  'Surface?': 'string | null',
  'VenueId?': 'number.integer',
  'Zip?': 'string | null',
}).configure({ ref: 'Venue' })

export type Venue = typeof VenueSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
