import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const InningSchema = type({
  'AwayTeamRuns?': 'number.integer | null',
  'GameID?': 'number.integer',
  'HomeTeamRuns?': 'number.integer | null',
  'InningID?': 'number.integer',
  'InningNumber?': 'number.integer',
})

export type Inning = typeof InningSchema.infer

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
  'AwayTeamErrors?': 'number.integer | null',
  'AwayTeamHits?': 'number.integer | null',
  'AwayTeamID?': 'number.integer',
  'AwayTeamMoneyLine?': 'number.integer | null',
  'AwayTeamProbablePitcherID?': 'number.integer | null',
  'AwayTeamRuns?': 'number.integer | null',
  'AwayTeamStartingPitcher?': 'string | null',
  'AwayTeamStartingPitcherID?': 'number.integer | null',
  'Balls?': 'number.integer | null',
  'Channel?': 'string | null',
  'CurrentHitter?': 'string | null',
  'CurrentHitterID?': 'number.integer | null',
  'CurrentHittingTeamID?': 'number.integer | null',
  'CurrentPitcher?': 'string | null',
  'CurrentPitcherID?': 'number.integer | null',
  'CurrentPitchingTeamID?': 'number.integer | null',
  'DateTime?': 'string | null',
  'DateTimeUTC?': 'string | null',
  'Day?': 'string | null',
  'DueUpHitterID1?': 'number.integer | null',
  'DueUpHitterID2?': 'number.integer | null',
  'DueUpHitterID3?': 'number.integer | null',
  'ForecastDescription?': 'string | null',
  'ForecastTempHigh?': 'number.integer | null',
  'ForecastTempLow?': 'number.integer | null',
  'ForecastWindChill?': 'number.integer | null',
  'ForecastWindDirection?': 'number.integer | null',
  'ForecastWindSpeed?': 'number.integer | null',
  'GameEndDateTime?': 'string | null',
  'GameID?': 'number.integer',
  'GlobalAwayTeamID?': 'number.integer',
  'GlobalGameID?': 'number.integer',
  'GlobalHomeTeamID?': 'number.integer',
  'HomeRotationNumber?': 'number.integer | null',
  'HomeTeam?': 'string | null',
  'HomeTeamErrors?': 'number.integer | null',
  'HomeTeamHits?': 'number.integer | null',
  'HomeTeamID?': 'number.integer',
  'HomeTeamMoneyLine?': 'number.integer | null',
  'HomeTeamProbablePitcherID?': 'number.integer | null',
  'HomeTeamRuns?': 'number.integer | null',
  'HomeTeamStartingPitcher?': 'string | null',
  'HomeTeamStartingPitcherID?': 'number.integer | null',
  'Inning?': 'number.integer | null',
  'InningDescription?': 'string | null',
  'InningHalf?': 'string | null',
  'Innings?': type(InningSchema).array(),
  'IsClosed?': 'boolean',
  'LastPlay?': 'string | null',
  'LosingPitcher?': 'string | null',
  'LosingPitcherID?': 'number.integer | null',
  'NeutralVenue?': 'boolean | null',
  'Outs?': 'number.integer | null',
  'OverPayout?': 'number.integer | null',
  'OverUnder?': 'number | null',
  'PointSpread?': 'number | null',
  'PointSpreadAwayTeamMoneyLine?': 'number.integer | null',
  'PointSpreadHomeTeamMoneyLine?': 'number.integer | null',
  'RescheduledFromGameID?': 'number.integer | null',
  'RescheduledGameID?': 'number.integer | null',
  'RunnerOnFirst?': 'boolean | null',
  'RunnerOnSecond?': 'boolean | null',
  'RunnerOnThird?': 'boolean | null',
  'SavingPitcher?': 'string | null',
  'SavingPitcherID?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'SeriesInfo?': SeriesSchema,
  'StadiumID?': 'number.integer | null',
  'Status?': 'string | null',
  'Strikes?': 'number.integer | null',
  'UnderPayout?': 'number.integer | null',
  'Updated?': 'string | null',
  'WinningPitcher?': 'string | null',
  'WinningPitcherID?': 'number.integer | null',
})

export type Game = typeof GameSchema.infer

export const PlayerGameSchema = type({
  'AtBats?': 'number | null',
  'BallsInPlay?': 'number | null',
  'BattingAverage?': 'number | null',
  'BattingAverageOnBallsInPlay?': 'number | null',
  'BattingOrder?': 'number.integer | null',
  'BattingOrderConfirmed?': 'boolean | null',
  'CaughtStealing?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DoublePlays?': 'number | null',
  'Doubles?': 'number | null',
  'DraftKingsPosition?': 'string | null',
  'DraftKingsSalary?': 'number.integer | null',
  'EarnedRunAverage?': 'number | null',
  'Errors?': 'number | null',
  'FanDuelPosition?': 'string | null',
  'FanDuelSalary?': 'number.integer | null',
  'FantasyDataSalary?': 'number.integer | null',
  'FantasyDraftPosition?': 'string | null',
  'FantasyDraftSalary?': 'number.integer | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsBatting?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsFantasyDraft?': 'number | null',
  'FantasyPointsPitching?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldingIndependentPitching?': 'number | null',
  'FlyOuts?': 'number | null',
  'GameID?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'GlobalGameID?': 'number.integer | null',
  'GlobalOpponentID?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'GrandSlams?': 'number | null',
  'GroundIntoDoublePlay?': 'number | null',
  'GroundOuts?': 'number | null',
  'HitByPitch?': 'number | null',
  'Hits?': 'number | null',
  'HomeOrAway?': 'string | null',
  'HomeRuns?': 'number | null',
  'InjuryBodyPart?': 'string | null',
  'InjuryNotes?': 'string | null',
  'InjuryStartDate?': 'string | null',
  'InjuryStatus?': 'string | null',
  'InningsPitchedDecimal?': 'number | null',
  'InningsPitchedFull?': 'number | null',
  'InningsPitchedOuts?': 'number | null',
  'IntentionalWalks?': 'number | null',
  'IsGameOver?': 'boolean',
  'IsolatedPower?': 'number | null',
  'LeftOnBase?': 'number | null',
  'LineOuts?': 'number | null',
  'Losses?': 'number | null',
  'Name?': 'string | null',
  'OnBasePercentage?': 'number | null',
  'OnBasePlusSlugging?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'OpponentPositionRank?': 'number.integer | null',
  'OpponentRank?': 'number.integer | null',
  'Outs?': 'number | null',
  'PitchesSeen?': 'number | null',
  'PitchesThrown?': 'number | null',
  'PitchesThrownStrikes?': 'number | null',
  'PitchingBallsInPlay?': 'number | null',
  'PitchingBattingAverageAgainst?': 'number | null',
  'PitchingBattingAverageOnBallsInPlay?': 'number | null',
  'PitchingBlownSaves?': 'number | null',
  'PitchingCatchersInterference?': 'number | null',
  'PitchingCompleteGames?': 'number | null',
  'PitchingDoublePlays?': 'number | null',
  'PitchingDoubles?': 'number | null',
  'PitchingEarnedRuns?': 'number | null',
  'PitchingFlyOuts?': 'number | null',
  'PitchingGrandSlams?': 'number | null',
  'PitchingGroundIntoDoublePlay?': 'number | null',
  'PitchingGroundOuts?': 'number | null',
  'PitchingHitByPitch?': 'number | null',
  'PitchingHits?': 'number | null',
  'PitchingHolds?': 'number | null',
  'PitchingHomeRuns?': 'number | null',
  'PitchingInningStarted?': 'number.integer | null',
  'PitchingIntentionalWalks?': 'number | null',
  'PitchingLineOuts?': 'number | null',
  'PitchingNoHitters?': 'number | null',
  'PitchingOnBasePercentage?': 'number | null',
  'PitchingOnBasePlusSlugging?': 'number | null',
  'PitchingPerfectGames?': 'number | null',
  'PitchingPlateAppearances?': 'number | null',
  'PitchingPopOuts?': 'number | null',
  'PitchingQualityStarts?': 'number | null',
  'PitchingReachedOnError?': 'number | null',
  'PitchingRuns?': 'number | null',
  'PitchingSacrificeFlies?': 'number | null',
  'PitchingSacrifices?': 'number | null',
  'PitchingShutOuts?': 'number | null',
  'PitchingSingles?': 'number | null',
  'PitchingSluggingPercentage?': 'number | null',
  'PitchingStrikeouts?': 'number | null',
  'PitchingStrikeoutsPerNineInnings?': 'number | null',
  'PitchingTotalBases?': 'number | null',
  'PitchingTriples?': 'number | null',
  'PitchingWalks?': 'number | null',
  'PitchingWalksPerNineInnings?': 'number | null',
  'PitchingWeightedOnBasePercentage?': 'number | null',
  'PlateAppearances?': 'number | null',
  'PlayerID?': 'number.integer | null',
  'PopOuts?': 'number | null',
  'Position?': 'string | null',
  'PositionCategory?': 'string | null',
  'ReachedOnError?': 'number | null',
  'Runs?': 'number | null',
  'RunsBattedIn?': 'number | null',
  'SacrificeFlies?': 'number | null',
  'Sacrifices?': 'number | null',
  'Saves?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Singles?': 'number | null',
  'SluggingPercentage?': 'number | null',
  'Started?': 'number.integer | null',
  'StatID?': 'number.integer',
  'StolenBases?': 'number | null',
  'Strikeouts?': 'number | null',
  'SubstituteBattingOrder?': 'number.integer | null',
  'SubstituteBattingOrderSequence?': 'number.integer | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'TotalBases?': 'number | null',
  'TotalOutsPitched?': 'number | null',
  'Triples?': 'number | null',
  'Updated?': 'string | null',
  'Walks?': 'number | null',
  'WalksHitsPerInningsPitched?': 'number | null',
  'WeightedOnBasePercentage?': 'number | null',
  'Wins?': 'number | null',
  'YahooPosition?': 'string | null',
  'YahooSalary?': 'number.integer | null',
})

export type PlayerGame = typeof PlayerGameSchema.infer

export const TeamGameSchema = type({
  'AtBats?': 'number | null',
  'BallsInPlay?': 'number | null',
  'BattingAverage?': 'number | null',
  'BattingAverageOnBallsInPlay?': 'number | null',
  'BattingOrderConfirmed?': 'boolean | null',
  'CaughtStealing?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DoublePlays?': 'number | null',
  'Doubles?': 'number | null',
  'EarnedRunAverage?': 'number | null',
  'Errors?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsBatting?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsFantasyDraft?': 'number | null',
  'FantasyPointsPitching?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldingIndependentPitching?': 'number | null',
  'FlyOuts?': 'number | null',
  'GameID?': 'number.integer | null',
  'Games?': 'number.integer | null',
  'GlobalGameID?': 'number.integer | null',
  'GlobalOpponentID?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'GrandSlams?': 'number | null',
  'GroundIntoDoublePlay?': 'number | null',
  'GroundOuts?': 'number | null',
  'HitByPitch?': 'number | null',
  'Hits?': 'number | null',
  'HomeOrAway?': 'string | null',
  'HomeRuns?': 'number | null',
  'InningsPitchedDecimal?': 'number | null',
  'InningsPitchedFull?': 'number | null',
  'InningsPitchedOuts?': 'number | null',
  'IntentionalWalks?': 'number | null',
  'IsGameOver?': 'boolean',
  'IsolatedPower?': 'number | null',
  'LeftOnBase?': 'number | null',
  'LineOuts?': 'number | null',
  'Losses?': 'number | null',
  'Name?': 'string | null',
  'OnBasePercentage?': 'number | null',
  'OnBasePlusSlugging?': 'number | null',
  'Opponent?': 'string | null',
  'OpponentID?': 'number.integer | null',
  'Outs?': 'number | null',
  'PitchesSeen?': 'number | null',
  'PitchesThrown?': 'number | null',
  'PitchesThrownStrikes?': 'number | null',
  'PitchingBallsInPlay?': 'number | null',
  'PitchingBattingAverageAgainst?': 'number | null',
  'PitchingBattingAverageOnBallsInPlay?': 'number | null',
  'PitchingBlownSaves?': 'number | null',
  'PitchingCatchersInterference?': 'number | null',
  'PitchingCompleteGames?': 'number | null',
  'PitchingDoublePlays?': 'number | null',
  'PitchingDoubles?': 'number | null',
  'PitchingEarnedRuns?': 'number | null',
  'PitchingFlyOuts?': 'number | null',
  'PitchingGrandSlams?': 'number | null',
  'PitchingGroundIntoDoublePlay?': 'number | null',
  'PitchingGroundOuts?': 'number | null',
  'PitchingHitByPitch?': 'number | null',
  'PitchingHits?': 'number | null',
  'PitchingHolds?': 'number | null',
  'PitchingHomeRuns?': 'number | null',
  'PitchingInningStarted?': 'number.integer | null',
  'PitchingIntentionalWalks?': 'number | null',
  'PitchingLineOuts?': 'number | null',
  'PitchingNoHitters?': 'number | null',
  'PitchingOnBasePercentage?': 'number | null',
  'PitchingOnBasePlusSlugging?': 'number | null',
  'PitchingPerfectGames?': 'number | null',
  'PitchingPlateAppearances?': 'number | null',
  'PitchingPopOuts?': 'number | null',
  'PitchingQualityStarts?': 'number | null',
  'PitchingReachedOnError?': 'number | null',
  'PitchingRuns?': 'number | null',
  'PitchingSacrificeFlies?': 'number | null',
  'PitchingSacrifices?': 'number | null',
  'PitchingShutOuts?': 'number | null',
  'PitchingSingles?': 'number | null',
  'PitchingSluggingPercentage?': 'number | null',
  'PitchingStrikeouts?': 'number | null',
  'PitchingStrikeoutsPerNineInnings?': 'number | null',
  'PitchingTotalBases?': 'number | null',
  'PitchingTriples?': 'number | null',
  'PitchingWalks?': 'number | null',
  'PitchingWalksPerNineInnings?': 'number | null',
  'PitchingWeightedOnBasePercentage?': 'number | null',
  'PlateAppearances?': 'number | null',
  'PopOuts?': 'number | null',
  'ReachedOnError?': 'number | null',
  'Runs?': 'number | null',
  'RunsBattedIn?': 'number | null',
  'SacrificeFlies?': 'number | null',
  'Sacrifices?': 'number | null',
  'Saves?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Singles?': 'number | null',
  'SluggingPercentage?': 'number | null',
  'StatID?': 'number.integer',
  'StolenBases?': 'number | null',
  'Strikeouts?': 'number | null',
  'SubstituteBattingOrder?': 'number.integer | null',
  'SubstituteBattingOrderSequence?': 'number.integer | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'TotalBases?': 'number | null',
  'TotalOutsPitched?': 'number | null',
  'Triples?': 'number | null',
  'Updated?': 'string | null',
  'Walks?': 'number | null',
  'WalksHitsPerInningsPitched?': 'number | null',
  'WeightedOnBasePercentage?': 'number | null',
  'Wins?': 'number | null',
})

export type TeamGame = typeof TeamGameSchema.infer

export const BoxScoreSchema = type({
  'Game?': GameSchema,
  'Innings?': type(InningSchema).array(),
  'PlayerGames?': type(PlayerGameSchema).array(),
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

export const PlayerSchema = type({
  'BatHand?': 'string | null',
  'BirthCity?': 'string | null',
  'BirthCountry?': 'string | null',
  'BirthDate?': 'string | null',
  'BirthState?': 'string | null',
  'College?': 'string | null',
  'DraftKingsName?': 'string | null',
  'DraftKingsPlayerID?': 'number.integer | null',
  'Experience?': 'string | null',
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
  'MLBAMID?': 'number.integer | null',
  'PhotoUrl?': 'string | null',
  'PlayerID?': 'number.integer',
  'Position?': 'string | null',
  'PositionCategory?': 'string | null',
  'ProDebut?': 'string | null',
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
  'ThrowHand?': 'string | null',
  'UpcomingGameID?': 'number.integer | null',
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

export const PlayerSeasonSchema = type({
  'AtBats?': 'number | null',
  'AuctionValue?': 'number.integer | null',
  'AverageDraftPosition?': 'number | null',
  'BallsInPlay?': 'number | null',
  'BattingAverage?': 'number | null',
  'BattingAverageOnBallsInPlay?': 'number | null',
  'BattingOrder?': 'number.integer | null',
  'BattingOrderConfirmed?': 'boolean | null',
  'CaughtStealing?': 'number | null',
  'DoublePlays?': 'number | null',
  'Doubles?': 'number | null',
  'EarnedRunAverage?': 'number | null',
  'Errors?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsBatting?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsFantasyDraft?': 'number | null',
  'FantasyPointsPitching?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldingIndependentPitching?': 'number | null',
  'FlyOuts?': 'number | null',
  'Games?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'GrandSlams?': 'number | null',
  'GroundIntoDoublePlay?': 'number | null',
  'GroundOuts?': 'number | null',
  'HitByPitch?': 'number | null',
  'Hits?': 'number | null',
  'HomeRuns?': 'number | null',
  'InningsPitchedDecimal?': 'number | null',
  'InningsPitchedFull?': 'number | null',
  'InningsPitchedOuts?': 'number | null',
  'IntentionalWalks?': 'number | null',
  'IsolatedPower?': 'number | null',
  'LeftOnBase?': 'number | null',
  'LineOuts?': 'number | null',
  'Losses?': 'number | null',
  'Name?': 'string | null',
  'OnBasePercentage?': 'number | null',
  'OnBasePlusSlugging?': 'number | null',
  'Outs?': 'number | null',
  'PitchesSeen?': 'number | null',
  'PitchesThrown?': 'number | null',
  'PitchesThrownStrikes?': 'number | null',
  'PitchingBallsInPlay?': 'number | null',
  'PitchingBattingAverageAgainst?': 'number | null',
  'PitchingBattingAverageOnBallsInPlay?': 'number | null',
  'PitchingBlownSaves?': 'number | null',
  'PitchingCatchersInterference?': 'number | null',
  'PitchingCompleteGames?': 'number | null',
  'PitchingDoublePlays?': 'number | null',
  'PitchingDoubles?': 'number | null',
  'PitchingEarnedRuns?': 'number | null',
  'PitchingFlyOuts?': 'number | null',
  'PitchingGrandSlams?': 'number | null',
  'PitchingGroundIntoDoublePlay?': 'number | null',
  'PitchingGroundOuts?': 'number | null',
  'PitchingHitByPitch?': 'number | null',
  'PitchingHits?': 'number | null',
  'PitchingHolds?': 'number | null',
  'PitchingHomeRuns?': 'number | null',
  'PitchingInningStarted?': 'number.integer | null',
  'PitchingIntentionalWalks?': 'number | null',
  'PitchingLineOuts?': 'number | null',
  'PitchingNoHitters?': 'number | null',
  'PitchingOnBasePercentage?': 'number | null',
  'PitchingOnBasePlusSlugging?': 'number | null',
  'PitchingPerfectGames?': 'number | null',
  'PitchingPlateAppearances?': 'number | null',
  'PitchingPopOuts?': 'number | null',
  'PitchingQualityStarts?': 'number | null',
  'PitchingReachedOnError?': 'number | null',
  'PitchingRuns?': 'number | null',
  'PitchingSacrificeFlies?': 'number | null',
  'PitchingSacrifices?': 'number | null',
  'PitchingShutOuts?': 'number | null',
  'PitchingSingles?': 'number | null',
  'PitchingSluggingPercentage?': 'number | null',
  'PitchingStrikeouts?': 'number | null',
  'PitchingStrikeoutsPerNineInnings?': 'number | null',
  'PitchingTotalBases?': 'number | null',
  'PitchingTriples?': 'number | null',
  'PitchingWalks?': 'number | null',
  'PitchingWalksPerNineInnings?': 'number | null',
  'PitchingWeightedOnBasePercentage?': 'number | null',
  'PlateAppearances?': 'number | null',
  'PlayerID?': 'number.integer | null',
  'PopOuts?': 'number | null',
  'Position?': 'string | null',
  'PositionCategory?': 'string | null',
  'ReachedOnError?': 'number | null',
  'Runs?': 'number | null',
  'RunsBattedIn?': 'number | null',
  'SacrificeFlies?': 'number | null',
  'Sacrifices?': 'number | null',
  'Saves?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Singles?': 'number | null',
  'SluggingPercentage?': 'number | null',
  'Started?': 'number.integer | null',
  'StatID?': 'number.integer',
  'StolenBases?': 'number | null',
  'Strikeouts?': 'number | null',
  'SubstituteBattingOrder?': 'number.integer | null',
  'SubstituteBattingOrderSequence?': 'number.integer | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'TotalBases?': 'number | null',
  'TotalOutsPitched?': 'number | null',
  'Triples?': 'number | null',
  'Updated?': 'string | null',
  'Walks?': 'number | null',
  'WalksHitsPerInningsPitched?': 'number | null',
  'WeightedOnBasePercentage?': 'number | null',
  'Wins?': 'number | null',
})

export type PlayerSeason = typeof PlayerSeasonSchema.infer

export const SeasonSchema = type({
  'ApiSeason?': 'string | null',
  'PostSeasonStartDate?': 'string | null',
  'RegularSeasonStartDate?': 'string | null',
  'Season?': 'number.integer',
  'SeasonType?': 'string | null',
})

export type Season = typeof SeasonSchema.infer

export const StadiumSchema = type({
  'Active?': 'boolean',
  'Altitude?': 'number.integer | null',
  'Capacity?': 'number.integer | null',
  'CenterField?': 'number.integer | null',
  'City?': 'string | null',
  'Country?': 'string | null',
  'GeoLat?': 'number | null',
  'GeoLong?': 'number | null',
  'HomePlateDirection?': 'number.integer | null',
  'LeftCenterField?': 'number.integer | null',
  'LeftField?': 'number.integer | null',
  'MidLeftCenterField?': 'number.integer | null',
  'MidLeftField?': 'number.integer | null',
  'MidRightCenterField?': 'number.integer | null',
  'MidRightField?': 'number.integer | null',
  'Name?': 'string | null',
  'RightCenterField?': 'number.integer | null',
  'RightField?': 'number.integer | null',
  'StadiumID?': 'number.integer',
  'State?': 'string | null',
  'Surface?': 'string | null',
  'Type?': 'string | null',
})

export type Stadium = typeof StadiumSchema.infer

export const StandingSchema = type({
  'AwayLosses?': 'number.integer | null',
  'AwayWins?': 'number.integer | null',
  'City?': 'string | null',
  'DayLosses?': 'number.integer | null',
  'DayWins?': 'number.integer | null',
  'Division?': 'string | null',
  'DivisionLosses?': 'number.integer | null',
  'DivisionRank?': 'number.integer | null',
  'DivisionWins?': 'number.integer | null',
  'GamesBehind?': 'number | null',
  'GlobalTeamID?': 'number.integer | null',
  'HomeLosses?': 'number.integer | null',
  'HomeWins?': 'number.integer | null',
  'Key?': 'string | null',
  'LastTenGamesLosses?': 'number.integer | null',
  'LastTenGamesWins?': 'number.integer | null',
  'League?': 'string | null',
  'LeagueRank?': 'number.integer | null',
  'Losses?': 'number.integer | null',
  'Name?': 'string | null',
  'NightLosses?': 'number.integer | null',
  'NightWins?': 'number.integer | null',
  'Percentage?': 'number | null',
  'RunsAgainst?': 'number.integer | null',
  'RunsScored?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeasonType?': 'number.integer',
  'Streak?': 'string | null',
  'TeamID?': 'number.integer',
  'WildCardGamesBehind?': 'number | null',
  'WildCardRank?': 'number.integer | null',
  'Wins?': 'number.integer | null',
})

export type Standing = typeof StandingSchema.infer

export const TeamSchema = type({
  'Active?': 'boolean',
  'City?': 'string | null',
  'Division?': 'string | null',
  'GlobalTeamID?': 'number.integer',
  'Key?': 'string | null',
  'League?': 'string | null',
  'Name?': 'string | null',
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
  'AtBats?': 'number | null',
  'BallsInPlay?': 'number | null',
  'BattingAverage?': 'number | null',
  'BattingAverageOnBallsInPlay?': 'number | null',
  'BattingOrderConfirmed?': 'boolean | null',
  'CaughtStealing?': 'number | null',
  'DoublePlays?': 'number | null',
  'Doubles?': 'number | null',
  'EarnedRunAverage?': 'number | null',
  'Errors?': 'number | null',
  'FantasyPoints?': 'number | null',
  'FantasyPointsBatting?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FantasyPointsFanDuel?': 'number | null',
  'FantasyPointsFantasyDraft?': 'number | null',
  'FantasyPointsPitching?': 'number | null',
  'FantasyPointsYahoo?': 'number | null',
  'FieldingIndependentPitching?': 'number | null',
  'FlyOuts?': 'number | null',
  'Games?': 'number.integer | null',
  'GlobalTeamID?': 'number.integer | null',
  'GrandSlams?': 'number | null',
  'GroundIntoDoublePlay?': 'number | null',
  'GroundOuts?': 'number | null',
  'HitByPitch?': 'number | null',
  'Hits?': 'number | null',
  'HomeRuns?': 'number | null',
  'InningsPitchedDecimal?': 'number | null',
  'InningsPitchedFull?': 'number | null',
  'InningsPitchedOuts?': 'number | null',
  'IntentionalWalks?': 'number | null',
  'IsolatedPower?': 'number | null',
  'LeftOnBase?': 'number | null',
  'LineOuts?': 'number | null',
  'Losses?': 'number | null',
  'Name?': 'string | null',
  'OnBasePercentage?': 'number | null',
  'OnBasePlusSlugging?': 'number | null',
  'Outs?': 'number | null',
  'PitchesSeen?': 'number | null',
  'PitchesThrown?': 'number | null',
  'PitchesThrownStrikes?': 'number | null',
  'PitchingBallsInPlay?': 'number | null',
  'PitchingBattingAverageAgainst?': 'number | null',
  'PitchingBattingAverageOnBallsInPlay?': 'number | null',
  'PitchingBlownSaves?': 'number | null',
  'PitchingCatchersInterference?': 'number | null',
  'PitchingCompleteGames?': 'number | null',
  'PitchingDoublePlays?': 'number | null',
  'PitchingDoubles?': 'number | null',
  'PitchingEarnedRuns?': 'number | null',
  'PitchingFlyOuts?': 'number | null',
  'PitchingGrandSlams?': 'number | null',
  'PitchingGroundIntoDoublePlay?': 'number | null',
  'PitchingGroundOuts?': 'number | null',
  'PitchingHitByPitch?': 'number | null',
  'PitchingHits?': 'number | null',
  'PitchingHolds?': 'number | null',
  'PitchingHomeRuns?': 'number | null',
  'PitchingInningStarted?': 'number.integer | null',
  'PitchingIntentionalWalks?': 'number | null',
  'PitchingLineOuts?': 'number | null',
  'PitchingNoHitters?': 'number | null',
  'PitchingOnBasePercentage?': 'number | null',
  'PitchingOnBasePlusSlugging?': 'number | null',
  'PitchingPerfectGames?': 'number | null',
  'PitchingPlateAppearances?': 'number | null',
  'PitchingPopOuts?': 'number | null',
  'PitchingQualityStarts?': 'number | null',
  'PitchingReachedOnError?': 'number | null',
  'PitchingRuns?': 'number | null',
  'PitchingSacrificeFlies?': 'number | null',
  'PitchingSacrifices?': 'number | null',
  'PitchingShutOuts?': 'number | null',
  'PitchingSingles?': 'number | null',
  'PitchingSluggingPercentage?': 'number | null',
  'PitchingStrikeouts?': 'number | null',
  'PitchingStrikeoutsPerNineInnings?': 'number | null',
  'PitchingTotalBases?': 'number | null',
  'PitchingTriples?': 'number | null',
  'PitchingWalks?': 'number | null',
  'PitchingWalksPerNineInnings?': 'number | null',
  'PitchingWeightedOnBasePercentage?': 'number | null',
  'PlateAppearances?': 'number | null',
  'PopOuts?': 'number | null',
  'ReachedOnError?': 'number | null',
  'Runs?': 'number | null',
  'RunsBattedIn?': 'number | null',
  'SacrificeFlies?': 'number | null',
  'Sacrifices?': 'number | null',
  'Saves?': 'number | null',
  'Season?': 'number.integer | null',
  'SeasonType?': 'number.integer | null',
  'Singles?': 'number | null',
  'SluggingPercentage?': 'number | null',
  'StatID?': 'number.integer',
  'StolenBases?': 'number | null',
  'Strikeouts?': 'number | null',
  'SubstituteBattingOrder?': 'number.integer | null',
  'SubstituteBattingOrderSequence?': 'number.integer | null',
  'Team?': 'string | null',
  'TeamID?': 'number.integer | null',
  'TotalBases?': 'number | null',
  'TotalOutsPitched?': 'number | null',
  'Triples?': 'number | null',
  'Updated?': 'string | null',
  'Walks?': 'number | null',
  'WalksHitsPerInningsPitched?': 'number | null',
  'WeightedOnBasePercentage?': 'number | null',
  'Wins?': 'number | null',
})

export type TeamSeason = typeof TeamSeasonSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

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

export const getFormatHitterVsPitcherHitteridPitcheridHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", hitterid: 'string', pitcherid: 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type(PlayerSeasonSchema).array()['~standard'] },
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
      format: "'JSON' | 'XML'",
      season: 'string',
      playerid: 'string',
      numberofgames: 'string',
    })['~standard'],
  },
  response: { '~standard': type(PlayerGameSchema).array()['~standard'] },
})

export const getFormatPlayerSeasonAwayStatsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(PlayerSeasonSchema).array()['~standard'] },
})

export const getFormatPlayerSeasonHomeStatsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(PlayerSeasonSchema).array()['~standard'] },
})

export const getFormatPlayerSeasonSplitStatsSeasonSplitHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", season: 'string', split: "'L' | 'R' | 'S'" })[
      '~standard'
    ],
  },
  response: { '~standard': type(PlayerSeasonSchema).array()['~standard'] },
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

export const getFormatPlayerSeasonStatsSplitByTeamSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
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
      format: "'JSON' | 'XML'",
      season: 'string',
      teamid: 'string',
      numberofgames: 'string',
    })['~standard'],
  },
  response: { '~standard': type(TeamGameSchema).array()['~standard'] },
})

export const getFormatTeamHittersVsPitcherGameidTeamHandler = defineHandler({
  param: {
    '~standard': type({ format: "'XML' | 'JSON'", gameid: 'string', team: 'string' })['~standard'],
  },
  response: { '~standard': type(PlayerSeasonSchema).array()['~standard'] },
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'", season: 'string' })['~standard'] },
  response: { '~standard': type(TeamSeasonSchema).array()['~standard'] },
})

export const getFormatTeamsHandler = defineHandler({
  param: { '~standard': type({ format: "'XML' | 'JSON'" })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})
