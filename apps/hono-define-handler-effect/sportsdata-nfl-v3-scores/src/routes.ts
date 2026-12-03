import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ByeSchema = Schema.Struct({
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Bye = Schema.Schema.Type<typeof ByeSchema>

export const DepthChartSchema = Schema.Struct({
  DepthChartID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  DepthOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type DepthChart = Schema.Schema.Type<typeof DepthChartSchema>

export const StadiumSchema = Schema.Struct({
  Capacity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Country: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayingSurface: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StadiumID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  State: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Type: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Stadium = Schema.Schema.Type<typeof StadiumSchema>

export const GameSchema = Schema.Struct({
  AwayAssistedTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayBlockedKickReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayBlockedKickReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayBlockedKicks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayCompletionPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwayExtraPointKickingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayExtraPointKickingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayExtraPointPassingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayExtraPointPassingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayExtraPointRushingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayExtraPointRushingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayExtraPointsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFieldGoalAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFieldGoalReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayFieldGoalReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFieldGoalsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFirstDowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFirstDownsByPassing: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFirstDownsByPenalty: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFirstDownsByRushing: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFourthDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFourthDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFourthDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwayFumbleReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayFumbleReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFumbles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFumblesForced: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayFumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayGiveaways: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayGoalToGoAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayGoalToGoConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayInterceptionReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayInterceptionReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  AwayInterceptionReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayKickReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayKickReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayKickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayKickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayKickoffTouchbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayKickoffs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayKickoffsInEndZone: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayOffensivePlays: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayOffensiveYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayOffensiveYardsPerPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwayPasserRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwayPassesDefended: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPassingCompletions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPassingInterceptions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPassingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPassingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPassingYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwayPassingYardsPerCompletion: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwayPenalties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPenaltyYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPuntAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwayPuntNetAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwayPuntNetYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPuntReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPuntReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPuntReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPuntReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPuntYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPunts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayPuntsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayQuarterbackHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRedZoneAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRedZoneConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRushingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRushingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayRushingYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwaySackYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwaySacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwaySafeties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AwayScoreOvertime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwaySoloTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTakeaways: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayThirdDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayThirdDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayThirdDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AwayTimeOfPossession: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTimesSacked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTimesSackedYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTurnoverDifferential: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTwoPointConversionReturns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GameKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeAssistedTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeBlockedKickReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeBlockedKickReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeBlockedKicks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeCompletionPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeExtraPointKickingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeExtraPointKickingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeExtraPointPassingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeExtraPointPassingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeExtraPointRushingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeExtraPointRushingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeExtraPointsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFieldGoalAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFieldGoalReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeFieldGoalReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFieldGoalsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFirstDowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFirstDownsByPassing: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFirstDownsByPenalty: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFirstDownsByRushing: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFourthDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFourthDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFourthDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeFumbleReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeFumbleReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFumbles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFumblesForced: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeFumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeGiveaways: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeGoalToGoAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeGoalToGoConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeInterceptionReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeInterceptionReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  HomeInterceptionReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeKickReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeKickReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeKickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeKickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeKickoffTouchbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeKickoffs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeKickoffsInEndZone: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeOffensivePlays: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeOffensiveYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeOffensiveYardsPerPlay: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomePasserRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomePassesDefended: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePassingCompletions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePassingInterceptions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePassingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePassingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePassingYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomePassingYardsPerCompletion: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomePenalties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePenaltyYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePuntAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomePuntNetAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomePuntNetYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePuntReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePuntReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePuntReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePuntReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePuntYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePunts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomePuntsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeQuarterbackHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeRedZoneAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeRedZoneConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeRushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeRushingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeRushingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeRushingYardsPerAttempt: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeSackYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeSacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeSafeties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  HomeScoreOvertime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeSoloTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTakeaways: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeThirdDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeThirdDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeThirdDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeTimeOfPossession: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTimesSacked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTimesSackedYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTurnoverDifferential: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTwoPointConversionReturns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Humidity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsGameOver: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PlayingSurface: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ScoreID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Stadium: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StadiumDetails: Schema.optionalKey(StadiumSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Temperature: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TotalScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  WindSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Game = Schema.Schema.Type<typeof GameSchema>

export const NewsSchema = Schema.Struct({
  Author: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Categories: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Content: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NewsID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OriginalSource: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OriginalSourceUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerID2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Source: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team2: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamID2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TermsOfUse: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeAgo: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Url: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type News = Schema.Schema.Type<typeof NewsSchema>

export const PlayerSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Age: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AverageDraftPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BirthDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthDateString: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ByeWeek: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  College: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CollegeDraftPick: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CollegeDraftRound: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CollegeDraftTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CollegeDraftYear: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CurrentStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DeclaredInactive: Schema.optionalKey(Schema.Boolean),
  DepthDisplayOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DepthOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DepthPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DepthPositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Experience: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExperienceString: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyAlarmPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyDraftPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyPositionDepthOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Height: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HeightFeet: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HeightInches: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryPractice: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryPracticeDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsUndraftedFreeAgent: Schema.optionalKey(Schema.Boolean),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PhotoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RotoWirePlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RotoworldPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SportRadarPlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SportsDirectPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingDraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingFanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingGameOpponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpcomingGameWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  UpcomingOpponentPositionRank: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  UpcomingOpponentRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingYahooSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UsaTodayHeadshotNoBackgroundUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotNoBackgroundUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  XmlTeamPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YahooName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Player = Schema.Schema.Type<typeof PlayerSchema>

export const ScoringDetailSchema = Schema.Struct({
  GameKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerGameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoreID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoringDetailID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoringPlayID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoringType: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ScoringDetail = Schema.Schema.Type<typeof ScoringDetailSchema>

export const PlayerSeasonSchema = Schema.Struct({
  Activated: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AssistedTackles: Schema.optionalKey(Schema.Number),
  AuctionValue: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AuctionValuePPR: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AverageDraftPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AverageDraftPosition2QB: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AverageDraftPositionDynasty: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AverageDraftPositionPPR: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AverageDraftPositionRookie: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedKickReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedKickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BlockedKicks: Schema.optionalKey(Schema.Number),
  DefensiveSnapsPlayed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DefensiveTeamSnaps: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DefensiveTouchdowns: Schema.optionalKey(Schema.Number),
  ExtraPointsAttempted: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ExtraPointsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ExtraPointsMade: Schema.optionalKey(Schema.Number),
  FantasyPoints: Schema.optionalKey(Schema.Number),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFanDuel: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsFantasyDraft: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsPPR: Schema.optionalKey(Schema.Number),
  FantasyPointsYahoo: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FieldGoalPercentage: Schema.optionalKey(Schema.Number),
  FieldGoalReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsAttempted: Schema.optionalKey(Schema.Number),
  FieldGoalsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsLongestMade: Schema.optionalKey(Schema.Number),
  FieldGoalsMade: Schema.optionalKey(Schema.Number),
  FieldGoalsMade0to19: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade20to29: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade30to39: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade40to49: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalsMade50Plus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumbleReturnTouchdowns: Schema.optionalKey(Schema.Number),
  FumbleReturnYards: Schema.optionalKey(Schema.Number),
  Fumbles: Schema.optionalKey(Schema.Number),
  FumblesForced: Schema.optionalKey(Schema.Number),
  FumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumblesOutOfBounds: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumblesOwnRecoveries: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumblesRecovered: Schema.optionalKey(Schema.Number),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Humidity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InterceptionReturnTouchdowns: Schema.optionalKey(Schema.Number),
  InterceptionReturnYards: Schema.optionalKey(Schema.Number),
  Interceptions: Schema.optionalKey(Schema.Number),
  KickReturnFairCatches: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnLong: Schema.optionalKey(Schema.Number),
  KickReturnTouchdowns: Schema.optionalKey(Schema.Number),
  KickReturnYards: Schema.optionalKey(Schema.Number),
  KickReturnYardsPerAttempt: Schema.optionalKey(Schema.Number),
  KickReturns: Schema.optionalKey(Schema.Number),
  MiscAssistedTackles: Schema.optionalKey(Schema.Number),
  MiscFumblesForced: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MiscFumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  MiscSoloTackles: Schema.optionalKey(Schema.Number),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OffensiveFumbleRecoveryTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OffensiveSnapsPlayed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OffensiveTeamSnaps: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OffensiveTouchdowns: Schema.optionalKey(Schema.Number),
  PassesDefended: Schema.optionalKey(Schema.Number),
  PassingAttempts: Schema.optionalKey(Schema.Number),
  PassingCompletionPercentage: Schema.optionalKey(Schema.Number),
  PassingCompletions: Schema.optionalKey(Schema.Number),
  PassingInterceptions: Schema.optionalKey(Schema.Number),
  PassingLong: Schema.optionalKey(Schema.Number),
  PassingRating: Schema.optionalKey(Schema.Number),
  PassingSackYards: Schema.optionalKey(Schema.Number),
  PassingSacks: Schema.optionalKey(Schema.Number),
  PassingTouchdowns: Schema.optionalKey(Schema.Number),
  PassingYards: Schema.optionalKey(Schema.Number),
  PassingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  PassingYardsPerCompletion: Schema.optionalKey(Schema.Number),
  Played: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayerSeasonID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PuntAverage: Schema.optionalKey(Schema.Number),
  PuntInside20: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntNetAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntNetYards: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnFairCatches: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnLong: Schema.optionalKey(Schema.Number),
  PuntReturnTouchdowns: Schema.optionalKey(Schema.Number),
  PuntReturnYards: Schema.optionalKey(Schema.Number),
  PuntReturnYardsPerAttempt: Schema.optionalKey(Schema.Number),
  PuntReturns: Schema.optionalKey(Schema.Number),
  PuntTouchbacks: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntYards: Schema.optionalKey(Schema.Number),
  Punts: Schema.optionalKey(Schema.Number),
  PuntsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  QuarterbackHits: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingLong: Schema.optionalKey(Schema.Number),
  ReceivingTargets: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReceivingTouchdowns: Schema.optionalKey(Schema.Number),
  ReceivingYards: Schema.optionalKey(Schema.Number),
  ReceivingYardsPerReception: Schema.optionalKey(Schema.Number),
  ReceivingYardsPerTarget: Schema.optionalKey(Schema.Number),
  ReceptionPercentage: Schema.optionalKey(Schema.Number),
  Receptions: Schema.optionalKey(Schema.Number),
  RushingAttempts: Schema.optionalKey(Schema.Number),
  RushingLong: Schema.optionalKey(Schema.Number),
  RushingTouchdowns: Schema.optionalKey(Schema.Number),
  RushingYards: Schema.optionalKey(Schema.Number),
  RushingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  SackYards: Schema.optionalKey(Schema.Number),
  Sacks: Schema.optionalKey(Schema.Number),
  Safeties: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SafetiesAllowed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ScoringDetails: Schema.optionalKey(Schema.Array(ScoringDetailSchema)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SoloTackles: Schema.optionalKey(Schema.Number),
  SpecialTeamsAssistedTackles: Schema.optionalKey(Schema.Number),
  SpecialTeamsFumblesForced: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SpecialTeamsFumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  SpecialTeamsSnapsPlayed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SpecialTeamsSoloTackles: Schema.optionalKey(Schema.Number),
  SpecialTeamsTeamSnaps: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  SpecialTeamsTouchdowns: Schema.optionalKey(Schema.Number),
  Started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Tackles: Schema.optionalKey(Schema.Number),
  TacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Temperature: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Touchdowns: Schema.optionalKey(Schema.Number),
  TwoPointConversionPasses: Schema.optionalKey(Schema.Number),
  TwoPointConversionReceptions: Schema.optionalKey(Schema.Number),
  TwoPointConversionReturns: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TwoPointConversionRuns: Schema.optionalKey(Schema.Number),
  WindSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerSeason = Schema.Schema.Type<typeof PlayerSeasonSchema>

export const PlayerDetailSchema = Schema.Struct({
  Active: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Age: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AverageDraftPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  BirthDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthDateString: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ByeWeek: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  College: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CollegeDraftPick: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CollegeDraftRound: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CollegeDraftTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CollegeDraftYear: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CurrentStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DeclaredInactive: Schema.optionalKey(Schema.Boolean),
  DepthDisplayOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DepthOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DepthPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DepthPositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Experience: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExperienceString: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyAlarmPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyDraftPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyPosition: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyPositionDepthOrder: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Height: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HeightFeet: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HeightInches: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InjuryBodyPart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryPractice: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryPracticeDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  InjuryStatus: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsUndraftedFreeAgent: Schema.optionalKey(Schema.Boolean),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LatestNews: Schema.optionalKey(Schema.Array(NewsSchema)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PhotoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PlayerSeason: Schema.optionalKey(PlayerSeasonSchema),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PositionCategory: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RotoWirePlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RotoworldPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SportRadarPlayerID: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SportsDirectPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  StatsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingDraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingFanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingGameOpponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpcomingGameWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  UpcomingOpponentPositionRank: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  UpcomingOpponentRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingYahooSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UsaTodayHeadshotNoBackgroundUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotNoBackgroundUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayHeadshotUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UsaTodayPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  XmlTeamPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YahooName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type PlayerDetail = Schema.Schema.Type<typeof PlayerDetailSchema>

export const RefereeSchema = Schema.Struct({
  College: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Experience: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Position: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RefereeID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Referee = Schema.Schema.Type<typeof RefereeSchema>

export const ScheduleSchema = Schema.Struct({
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Canceled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Channel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ForecastDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ForecastTempHigh: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastTempLow: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindChill: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalAwayTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalHomeTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ScoreID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StadiumDetails: Schema.optionalKey(StadiumSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const ScoreSchema = Schema.Struct({
  Attendance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  AwayRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreOvertime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  AwayTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  AwayTimeouts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Canceled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Channel: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Closed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  Date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTimeUTC: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Distance: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Down: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DownAndDistance: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ForecastDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ForecastTempHigh: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastTempLow: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindChill: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ForecastWindSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameEndDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GameKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GeoLat: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GeoLong: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  GlobalAwayTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalHomeTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Has1stQuarterStarted: Schema.optionalKey(Schema.Boolean),
  Has2ndQuarterStarted: Schema.optionalKey(Schema.Boolean),
  Has3rdQuarterStarted: Schema.optionalKey(Schema.Boolean),
  Has4thQuarterStarted: Schema.optionalKey(Schema.Boolean),
  HasStarted: Schema.optionalKey(Schema.Boolean),
  HomeRotationNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScore: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreOvertime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeam: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HomeTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTeamMoneyLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HomeTimeouts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsInProgress: Schema.optionalKey(Schema.Boolean),
  IsOver: Schema.optionalKey(Schema.Boolean),
  IsOvertime: Schema.optionalKey(Schema.Boolean),
  LastPlay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  LastUpdated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NeutralVenue: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  OverPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PointSpreadAwayTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  PointSpreadHomeTeamMoneyLine: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  Possession: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Quarter: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuarterDescription: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RedZone: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RefereeID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoreID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StadiumDetails: Schema.optionalKey(StadiumSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Status: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeRemaining: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UnderPayout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Week: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  YardLine: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  YardLineTerritory: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type Score = Schema.Schema.Type<typeof ScoreSchema>

export const StandingSchema = Schema.Struct({
  Conference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ConferenceLosses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ConferenceRank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ConferenceTies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ConferenceWins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Division: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DivisionLosses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  DivisionRank: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  DivisionTies: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  DivisionWins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Losses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  NetPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Percentage: Schema.optionalKey(Schema.Number),
  PointsAgainst: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PointsFor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Ties: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Touchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Standing = Schema.Schema.Type<typeof StandingSchema>

export const TeamSchema = Schema.Struct({
  AverageDraftPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AverageDraftPosition2QB: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AverageDraftPositionDynasty: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  AverageDraftPositionPPR: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ByeWeek: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  City: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Conference: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DefensiveCoordinator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DefensiveScheme: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Division: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FanDuelName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FanDuelPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FantasyDraftName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FantasyDraftPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FullName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  HeadCoach: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Key: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveCoordinator: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OffensiveScheme: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PlayerID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  PrimaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  QuaternaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SecondaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SpecialTeamsCoach: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StadiumDetails: Schema.optionalKey(StadiumSchema),
  StadiumID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TertiaryColor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpcomingDraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingFanDuelSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingOpponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  UpcomingOpponentPositionRank: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  UpcomingOpponentRank: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  UpcomingYahooSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  WikipediaLogoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WikipediaWordMarkUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  YahooPlayerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const TeamDepthChartSchema = Schema.Struct({
  Defense: Schema.optionalKey(Schema.Array(DepthChartSchema)),
  Offense: Schema.optionalKey(Schema.Array(DepthChartSchema)),
  SpecialTeams: Schema.optionalKey(Schema.Array(DepthChartSchema)),
  TeamID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TeamDepthChart = Schema.Schema.Type<typeof TeamDepthChartSchema>

export const TeamGameSchema = Schema.Struct({
  AssistedTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlockedKickReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  BlockedKickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlockedKicks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CompletionPercentage: Schema.optionalKey(Schema.Number),
  Date: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DayOfWeek: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ExtraPointKickingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExtraPointKickingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  ExtraPointPassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExtraPointPassingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  ExtraPointPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ExtraPointRushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExtraPointRushingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  ExtraPointsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstDowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstDownsByPassing: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstDownsByPenalty: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstDownsByRushing: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumbleReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumbleReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Fumbles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumblesForced: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GameKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Giveaways: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalGameID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalOpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalToGoAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalToGoConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalToGoPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  HomeOrAway: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Humidity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InterceptionReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  InterceptionReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InterceptionReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  IsGameOver: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  KickReturnAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturnYardDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  KickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickoffTouchbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Kickoffs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickoffsInEndZone: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OffensivePlays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OffensiveYards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OffensiveYardsPerPlay: Schema.optionalKey(Schema.Number),
  Opponent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentAssistedTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentBlockedKickReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentBlockedKickReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentBlockedKicks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentCompletionPercentage: Schema.optionalKey(Schema.Number),
  OpponentExtraPointKickingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointKickingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointPassingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointPassingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentExtraPointRushingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointRushingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointsHadBlocked: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFieldGoalAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFieldGoalPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentFieldGoalReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFieldGoalReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFieldGoalsHadBlocked: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFirstDowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFirstDownsByPassing: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFirstDownsByPenalty: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFirstDownsByRushing: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFourthDownAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFourthDownConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFourthDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentFumbleReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFumbleReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFumbles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFumblesForced: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentGiveaways: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentGoalToGoAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentGoalToGoConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentGoalToGoPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentInterceptionReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentInterceptionReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentInterceptionReturns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentKickReturnAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentKickReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentKickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickoffTouchbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickoffs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickoffsInEndZone: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentOffensivePlays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentOffensiveYards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentOffensiveYardsPerPlay: Schema.optionalKey(Schema.Number),
  OpponentPasserRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPassesDefended: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingCompletions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentPassingDropbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingInterceptionPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPassingInterceptions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentPassingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  OpponentPassingYardsPerCompletion: Schema.optionalKey(Schema.Number),
  OpponentPenalties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPenaltyYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntAverage: Schema.optionalKey(Schema.Number),
  OpponentPuntNetAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPuntNetYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntReturnAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPuntReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentPuntReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPunts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentQuarterbackHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentQuarterbackHitsDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentQuarterbackHitsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentQuarterbackSacksDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentRedZoneAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRedZoneConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentRedZonePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRushingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRushingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRushingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  OpponentSackYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentSacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentSafeties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentScoreOvertime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentSoloTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTacklesForLossDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentTacklesForLossPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentTakeaways: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentThirdDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentThirdDownConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentThirdDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentTimeOfPossession: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentTimeOfPossessionMinutes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentTimeOfPossessionSeconds: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentTimesSacked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTimesSackedPercentage: Schema.optionalKey(Schema.Number),
  OpponentTimesSackedYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTurnoverDifferential: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentTwoPointConversionReturns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PasserRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassesDefended: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingCompletions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingDropbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingInterceptionPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingInterceptions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  PassingYardsPerCompletion: Schema.optionalKey(Schema.Number),
  Penalties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyYardDifferential: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PlayingSurface: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PointDifferential: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntAverage: Schema.optionalKey(Schema.Number),
  PuntNetAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntNetYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturnAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturnYardDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  PuntReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Punts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  QuarterbackHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  QuarterbackHitsDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  QuarterbackHitsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  QuarterbackSacksDifferential: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  RedZoneAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RedZoneConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RedZonePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  SackYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Sacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Safeties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoreID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoreOvertime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SoloTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Stadium: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TacklesForLossDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  TacklesForLossPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Takeaways: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamGameID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Temperature: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TimeOfPossession: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimeOfPossessionMinutes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimeOfPossessionSeconds: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimesSacked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimesSackedPercentage: Schema.optionalKey(Schema.Number),
  TimesSackedYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TotalScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Touchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TurnoverDifferential: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TwoPointConversionReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Week: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  WindSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TeamGame = Schema.Schema.Type<typeof TeamGameSchema>

export const TeamSeasonSchema = Schema.Struct({
  AssistedTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlockedKickReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  BlockedKickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  BlockedKicks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  CompletionPercentage: Schema.optionalKey(Schema.Number),
  ExtraPointKickingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExtraPointKickingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  ExtraPointPassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExtraPointPassingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  ExtraPointPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ExtraPointRushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ExtraPointRushingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  ExtraPointsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FieldGoalReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstDowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstDownsByPassing: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstDownsByPenalty: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FirstDownsByRushing: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FourthDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FumbleReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumbleReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Fumbles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumblesForced: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  FumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Games: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Giveaways: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  GlobalTeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalToGoAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalToGoConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  GoalToGoPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Humidity: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InterceptionReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  InterceptionReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  InterceptionReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturnAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  KickReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturnYardDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  KickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickoffTouchbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Kickoffs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  KickoffsInEndZone: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OffensivePlays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OffensiveYards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OffensiveYardsPerPlay: Schema.optionalKey(Schema.Number),
  OpponentAssistedTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentBlockedKickReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentBlockedKickReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentBlockedKicks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentCompletionPercentage: Schema.optionalKey(Schema.Number),
  OpponentExtraPointKickingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointKickingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointPassingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointPassingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentExtraPointRushingAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointRushingConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentExtraPointsHadBlocked: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFieldGoalAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFieldGoalPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentFieldGoalReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFieldGoalReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFieldGoalsHadBlocked: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFieldGoalsMade: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFirstDowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFirstDownsByPassing: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFirstDownsByPenalty: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFirstDownsByRushing: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFourthDownAttempts: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFourthDownConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFourthDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentFumbleReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentFumbleReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFumbles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFumblesForced: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFumblesLost: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentFumblesRecovered: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentGiveaways: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentGoalToGoAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentGoalToGoConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentGoalToGoPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentInterceptionReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentInterceptionReturnYards: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentInterceptionReturns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentKickReturnAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentKickReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentKickReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickoffTouchbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickoffs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentKickoffsInEndZone: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentOffensivePlays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentOffensiveYards: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentOffensiveYardsPerPlay: Schema.optionalKey(Schema.Number),
  OpponentPasserRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPassesDefended: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingCompletions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentPassingDropbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingInterceptionPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPassingInterceptions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentPassingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPassingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  OpponentPassingYardsPerCompletion: Schema.optionalKey(Schema.Number),
  OpponentPenalties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPenaltyYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntAverage: Schema.optionalKey(Schema.Number),
  OpponentPuntNetAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPuntNetYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntReturnAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentPuntReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntReturnTouchdowns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentPuntReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPunts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentPuntsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentQuarterbackHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentQuarterbackHitsDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentQuarterbackHitsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentQuarterbackSacksDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentRedZoneAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRedZoneConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentRedZonePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRushingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRushingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentRushingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  OpponentSackYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentSacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentSafeties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentScoreOvertime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentSoloTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTacklesForLossDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentTacklesForLossPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentTakeaways: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentThirdDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentThirdDownConversions: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OpponentThirdDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  OpponentTimeOfPossession: Schema.optionalKey(Schema.NullOr(Schema.String)),
  OpponentTimesSacked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTimesSackedPercentage: Schema.optionalKey(Schema.Number),
  OpponentTimesSackedYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  OpponentTurnoverDifferential: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  OpponentTwoPointConversionReturns: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  OverUnder: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PasserRating: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassesDefended: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingCompletions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingDropbacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingInterceptionPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PassingInterceptions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PassingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  PassingYardsPerCompletion: Schema.optionalKey(Schema.Number),
  Penalties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyYardDifferential: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PenaltyYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PointDifferential: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PointSpread: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntAverage: Schema.optionalKey(Schema.Number),
  PuntNetAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntNetYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturnAverage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PuntReturnLong: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturnTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturnYardDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  PuntReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Punts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  PuntsHadBlocked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  QuarterbackHits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  QuarterbackHitsDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  QuarterbackHitsPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  QuarterbackSacksDifferential: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  RedZoneAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RedZoneConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RedZonePercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  ReturnYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingTouchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RushingYardsPerAttempt: Schema.optionalKey(Schema.Number),
  SackYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Sacks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Safeties: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoreOvertime: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ScoreQuarter1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoreQuarter2: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoreQuarter3: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ScoreQuarter4: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SoloTackles: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TacklesForLoss: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TacklesForLossDifferential: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  TacklesForLossPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Takeaways: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TeamName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TeamSeasonID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TeamStatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Temperature: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownAttempts: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownConversions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ThirdDownPercentage: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  TimeOfPossession: Schema.optionalKey(Schema.NullOr(Schema.String)),
  TimesSacked: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TimesSackedPercentage: Schema.optionalKey(Schema.Number),
  TimesSackedYards: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TotalScore: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Touchdowns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  TurnoverDifferential: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  TwoPointConversionReturns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  WindSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TeamSeason = Schema.Schema.Type<typeof TeamSeasonSchema>

export const TimeframeSchema = Schema.Struct({
  ApiSeason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ApiWeek: Schema.optionalKey(Schema.NullOr(Schema.String)),
  EndDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FirstGameEnd: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FirstGameStart: Schema.optionalKey(Schema.NullOr(Schema.String)),
  HasEnded: Schema.optionalKey(Schema.Boolean),
  HasFirstGameEnded: Schema.optionalKey(Schema.Boolean),
  HasFirstGameStarted: Schema.optionalKey(Schema.Boolean),
  HasGames: Schema.optionalKey(Schema.Boolean),
  HasLastGameEnded: Schema.optionalKey(Schema.Boolean),
  HasStarted: Schema.optionalKey(Schema.Boolean),
  LastGameEnd: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeasonType: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ShortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  StartDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Week: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Timeframe = Schema.Schema.Type<typeof TimeframeSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAllTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getFormatAreAnyGamesInProgressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getFormatByesSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ByeSchema)),
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export const getFormatCurrentWeekHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export const getFormatDepthChartsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['XML', 'JSON']) })),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamDepthChartSchema)),
})

export const getFormatFreeAgentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatGameStatsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatGameStatsByWeekSeasonWeekHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      week: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GameSchema)),
})

export const getFormatLastCompletedSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export const getFormatLastCompletedWeekHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export const getFormatNewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
})

export const getFormatNewsByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
})

export const getFormatNewsByPlayerIDPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
})

export const getFormatNewsByTeamTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      team: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NewsSchema)),
})

export const getFormatPingSecondsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      seconds: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      playerid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PlayerDetailSchema),
})

export const getFormatPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      team: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerDetailSchema)),
})

export const getFormatRefereesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RefereeSchema)),
})

export const getFormatRookiesSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PlayerSchema)),
})

export const getFormatSchedulesSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScheduleSchema)),
})

export const getFormatScoresSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreSchema)),
})

export const getFormatScoresByDateDateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      date: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreSchema)),
})

export const getFormatScoresByWeekSeasonWeekHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      week: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreSchema)),
})

export const getFormatSimulatedScoresNumberofplaysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      numberofplays: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ScoreSchema)),
})

export const getFormatStadiumsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StadiumSchema)),
})

export const getFormatStandingsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StandingSchema)),
})

export const getFormatTeamGameStatsSeasonWeekHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      week: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
      teamid: Schema.String,
      numberofgames: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamGameSchema)),
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSeasonSchema)),
})

export const getFormatTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getFormatTeamsSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getFormatTimeframesTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
      type: Schema.Literals(['current', 'upcoming', 'completed', 'recent', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('current')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TimeframeSchema)),
})

export const getFormatUpcomingSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export const getFormatUpcomingWeekHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['XML', 'JSON']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('XML')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})
