import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InningSchema = v.partial(
  v.object({
    AwayTeamRuns: v.nullable(v.pipe(v.number(), v.integer())),
    GameID: v.pipe(v.number(), v.integer()),
    HomeTeamRuns: v.nullable(v.pipe(v.number(), v.integer())),
    InningID: v.pipe(v.number(), v.integer()),
    InningNumber: v.pipe(v.number(), v.integer()),
  }),
)

export type Inning = v.InferOutput<typeof InningSchema>

export const SeriesSchema = v.partial(
  v.object({
    AwayTeamWins: v.pipe(v.number(), v.integer()),
    GameNumber: v.pipe(v.number(), v.integer()),
    HomeTeamWins: v.pipe(v.number(), v.integer()),
    MaxLength: v.pipe(v.number(), v.integer()),
  }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

export const GameSchema = v.partial(
  v.object({
    Attendance: v.nullable(v.pipe(v.number(), v.integer())),
    AwayRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeam: v.nullable(v.string()),
    AwayTeamErrors: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamHits: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamID: v.pipe(v.number(), v.integer()),
    AwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamProbablePitcherID: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamRuns: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamStartingPitcher: v.nullable(v.string()),
    AwayTeamStartingPitcherID: v.nullable(v.pipe(v.number(), v.integer())),
    Balls: v.nullable(v.pipe(v.number(), v.integer())),
    Channel: v.nullable(v.string()),
    CurrentHitter: v.nullable(v.string()),
    CurrentHitterID: v.nullable(v.pipe(v.number(), v.integer())),
    CurrentHittingTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    CurrentPitcher: v.nullable(v.string()),
    CurrentPitcherID: v.nullable(v.pipe(v.number(), v.integer())),
    CurrentPitchingTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    DateTime: v.nullable(v.string()),
    DateTimeUTC: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DueUpHitterID1: v.nullable(v.pipe(v.number(), v.integer())),
    DueUpHitterID2: v.nullable(v.pipe(v.number(), v.integer())),
    DueUpHitterID3: v.nullable(v.pipe(v.number(), v.integer())),
    ForecastDescription: v.nullable(v.string()),
    ForecastTempHigh: v.nullable(v.pipe(v.number(), v.integer())),
    ForecastTempLow: v.nullable(v.pipe(v.number(), v.integer())),
    ForecastWindChill: v.nullable(v.pipe(v.number(), v.integer())),
    ForecastWindDirection: v.nullable(v.pipe(v.number(), v.integer())),
    ForecastWindSpeed: v.nullable(v.pipe(v.number(), v.integer())),
    GameEndDateTime: v.nullable(v.string()),
    GameID: v.pipe(v.number(), v.integer()),
    GlobalAwayTeamID: v.pipe(v.number(), v.integer()),
    GlobalGameID: v.pipe(v.number(), v.integer()),
    GlobalHomeTeamID: v.pipe(v.number(), v.integer()),
    HomeRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeam: v.nullable(v.string()),
    HomeTeamErrors: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamHits: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamID: v.pipe(v.number(), v.integer()),
    HomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamProbablePitcherID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamRuns: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamStartingPitcher: v.nullable(v.string()),
    HomeTeamStartingPitcherID: v.nullable(v.pipe(v.number(), v.integer())),
    Inning: v.nullable(v.pipe(v.number(), v.integer())),
    InningDescription: v.nullable(v.string()),
    InningHalf: v.nullable(v.string()),
    Innings: v.array(InningSchema),
    IsClosed: v.boolean(),
    LastPlay: v.nullable(v.string()),
    LosingPitcher: v.nullable(v.string()),
    LosingPitcherID: v.nullable(v.pipe(v.number(), v.integer())),
    NeutralVenue: v.nullable(v.boolean()),
    Outs: v.nullable(v.pipe(v.number(), v.integer())),
    OverPayout: v.nullable(v.pipe(v.number(), v.integer())),
    OverUnder: v.nullable(v.number()),
    PointSpread: v.nullable(v.number()),
    PointSpreadAwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    PointSpreadHomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    RescheduledFromGameID: v.nullable(v.pipe(v.number(), v.integer())),
    RescheduledGameID: v.nullable(v.pipe(v.number(), v.integer())),
    RunnerOnFirst: v.nullable(v.boolean()),
    RunnerOnSecond: v.nullable(v.boolean()),
    RunnerOnThird: v.nullable(v.boolean()),
    SavingPitcher: v.nullable(v.string()),
    SavingPitcherID: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    SeriesInfo: SeriesSchema,
    StadiumID: v.nullable(v.pipe(v.number(), v.integer())),
    Status: v.nullable(v.string()),
    Strikes: v.nullable(v.pipe(v.number(), v.integer())),
    UnderPayout: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
    WinningPitcher: v.nullable(v.string()),
    WinningPitcherID: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const PlayerGameSchema = v.partial(
  v.object({
    AtBats: v.nullable(v.number()),
    BallsInPlay: v.nullable(v.number()),
    BattingAverage: v.nullable(v.number()),
    BattingAverageOnBallsInPlay: v.nullable(v.number()),
    BattingOrder: v.nullable(v.pipe(v.number(), v.integer())),
    BattingOrderConfirmed: v.nullable(v.boolean()),
    CaughtStealing: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DoublePlays: v.nullable(v.number()),
    Doubles: v.nullable(v.number()),
    DraftKingsPosition: v.nullable(v.string()),
    DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
    EarnedRunAverage: v.nullable(v.number()),
    Errors: v.nullable(v.number()),
    FanDuelPosition: v.nullable(v.string()),
    FanDuelSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyDataSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyDraftPosition: v.nullable(v.string()),
    FantasyDraftSalary: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsBatting: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsFantasyDraft: v.nullable(v.number()),
    FantasyPointsPitching: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldingIndependentPitching: v.nullable(v.number()),
    FlyOuts: v.nullable(v.number()),
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalOpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    GrandSlams: v.nullable(v.number()),
    GroundIntoDoublePlay: v.nullable(v.number()),
    GroundOuts: v.nullable(v.number()),
    HitByPitch: v.nullable(v.number()),
    Hits: v.nullable(v.number()),
    HomeOrAway: v.nullable(v.string()),
    HomeRuns: v.nullable(v.number()),
    InjuryBodyPart: v.nullable(v.string()),
    InjuryNotes: v.nullable(v.string()),
    InjuryStartDate: v.nullable(v.string()),
    InjuryStatus: v.nullable(v.string()),
    InningsPitchedDecimal: v.nullable(v.number()),
    InningsPitchedFull: v.nullable(v.number()),
    InningsPitchedOuts: v.nullable(v.number()),
    IntentionalWalks: v.nullable(v.number()),
    IsGameOver: v.boolean(),
    IsolatedPower: v.nullable(v.number()),
    LeftOnBase: v.nullable(v.number()),
    LineOuts: v.nullable(v.number()),
    Losses: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    OnBasePercentage: v.nullable(v.number()),
    OnBasePlusSlugging: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentPositionRank: v.nullable(v.pipe(v.number(), v.integer())),
    OpponentRank: v.nullable(v.pipe(v.number(), v.integer())),
    Outs: v.nullable(v.number()),
    PitchesSeen: v.nullable(v.number()),
    PitchesThrown: v.nullable(v.number()),
    PitchesThrownStrikes: v.nullable(v.number()),
    PitchingBallsInPlay: v.nullable(v.number()),
    PitchingBattingAverageAgainst: v.nullable(v.number()),
    PitchingBattingAverageOnBallsInPlay: v.nullable(v.number()),
    PitchingBlownSaves: v.nullable(v.number()),
    PitchingCatchersInterference: v.nullable(v.number()),
    PitchingCompleteGames: v.nullable(v.number()),
    PitchingDoublePlays: v.nullable(v.number()),
    PitchingDoubles: v.nullable(v.number()),
    PitchingEarnedRuns: v.nullable(v.number()),
    PitchingFlyOuts: v.nullable(v.number()),
    PitchingGrandSlams: v.nullable(v.number()),
    PitchingGroundIntoDoublePlay: v.nullable(v.number()),
    PitchingGroundOuts: v.nullable(v.number()),
    PitchingHitByPitch: v.nullable(v.number()),
    PitchingHits: v.nullable(v.number()),
    PitchingHolds: v.nullable(v.number()),
    PitchingHomeRuns: v.nullable(v.number()),
    PitchingInningStarted: v.nullable(v.pipe(v.number(), v.integer())),
    PitchingIntentionalWalks: v.nullable(v.number()),
    PitchingLineOuts: v.nullable(v.number()),
    PitchingNoHitters: v.nullable(v.number()),
    PitchingOnBasePercentage: v.nullable(v.number()),
    PitchingOnBasePlusSlugging: v.nullable(v.number()),
    PitchingPerfectGames: v.nullable(v.number()),
    PitchingPlateAppearances: v.nullable(v.number()),
    PitchingPopOuts: v.nullable(v.number()),
    PitchingQualityStarts: v.nullable(v.number()),
    PitchingReachedOnError: v.nullable(v.number()),
    PitchingRuns: v.nullable(v.number()),
    PitchingSacrificeFlies: v.nullable(v.number()),
    PitchingSacrifices: v.nullable(v.number()),
    PitchingShutOuts: v.nullable(v.number()),
    PitchingSingles: v.nullable(v.number()),
    PitchingSluggingPercentage: v.nullable(v.number()),
    PitchingStrikeouts: v.nullable(v.number()),
    PitchingStrikeoutsPerNineInnings: v.nullable(v.number()),
    PitchingTotalBases: v.nullable(v.number()),
    PitchingTriples: v.nullable(v.number()),
    PitchingWalks: v.nullable(v.number()),
    PitchingWalksPerNineInnings: v.nullable(v.number()),
    PitchingWeightedOnBasePercentage: v.nullable(v.number()),
    PlateAppearances: v.nullable(v.number()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    PopOuts: v.nullable(v.number()),
    Position: v.nullable(v.string()),
    PositionCategory: v.nullable(v.string()),
    ReachedOnError: v.nullable(v.number()),
    Runs: v.nullable(v.number()),
    RunsBattedIn: v.nullable(v.number()),
    SacrificeFlies: v.nullable(v.number()),
    Sacrifices: v.nullable(v.number()),
    Saves: v.nullable(v.number()),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    Singles: v.nullable(v.number()),
    SluggingPercentage: v.nullable(v.number()),
    Started: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    StolenBases: v.nullable(v.number()),
    Strikeouts: v.nullable(v.number()),
    SubstituteBattingOrder: v.nullable(v.pipe(v.number(), v.integer())),
    SubstituteBattingOrderSequence: v.nullable(v.pipe(v.number(), v.integer())),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    TotalBases: v.nullable(v.number()),
    TotalOutsPitched: v.nullable(v.number()),
    Triples: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    Walks: v.nullable(v.number()),
    WalksHitsPerInningsPitched: v.nullable(v.number()),
    WeightedOnBasePercentage: v.nullable(v.number()),
    Wins: v.nullable(v.number()),
    YahooPosition: v.nullable(v.string()),
    YahooSalary: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type PlayerGame = v.InferOutput<typeof PlayerGameSchema>

export const TeamGameSchema = v.partial(
  v.object({
    AtBats: v.nullable(v.number()),
    BallsInPlay: v.nullable(v.number()),
    BattingAverage: v.nullable(v.number()),
    BattingAverageOnBallsInPlay: v.nullable(v.number()),
    BattingOrderConfirmed: v.nullable(v.boolean()),
    CaughtStealing: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DoublePlays: v.nullable(v.number()),
    Doubles: v.nullable(v.number()),
    EarnedRunAverage: v.nullable(v.number()),
    Errors: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsBatting: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsFantasyDraft: v.nullable(v.number()),
    FantasyPointsPitching: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldingIndependentPitching: v.nullable(v.number()),
    FlyOuts: v.nullable(v.number()),
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalOpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    GrandSlams: v.nullable(v.number()),
    GroundIntoDoublePlay: v.nullable(v.number()),
    GroundOuts: v.nullable(v.number()),
    HitByPitch: v.nullable(v.number()),
    Hits: v.nullable(v.number()),
    HomeOrAway: v.nullable(v.string()),
    HomeRuns: v.nullable(v.number()),
    InningsPitchedDecimal: v.nullable(v.number()),
    InningsPitchedFull: v.nullable(v.number()),
    InningsPitchedOuts: v.nullable(v.number()),
    IntentionalWalks: v.nullable(v.number()),
    IsGameOver: v.boolean(),
    IsolatedPower: v.nullable(v.number()),
    LeftOnBase: v.nullable(v.number()),
    LineOuts: v.nullable(v.number()),
    Losses: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    OnBasePercentage: v.nullable(v.number()),
    OnBasePlusSlugging: v.nullable(v.number()),
    Opponent: v.nullable(v.string()),
    OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    Outs: v.nullable(v.number()),
    PitchesSeen: v.nullable(v.number()),
    PitchesThrown: v.nullable(v.number()),
    PitchesThrownStrikes: v.nullable(v.number()),
    PitchingBallsInPlay: v.nullable(v.number()),
    PitchingBattingAverageAgainst: v.nullable(v.number()),
    PitchingBattingAverageOnBallsInPlay: v.nullable(v.number()),
    PitchingBlownSaves: v.nullable(v.number()),
    PitchingCatchersInterference: v.nullable(v.number()),
    PitchingCompleteGames: v.nullable(v.number()),
    PitchingDoublePlays: v.nullable(v.number()),
    PitchingDoubles: v.nullable(v.number()),
    PitchingEarnedRuns: v.nullable(v.number()),
    PitchingFlyOuts: v.nullable(v.number()),
    PitchingGrandSlams: v.nullable(v.number()),
    PitchingGroundIntoDoublePlay: v.nullable(v.number()),
    PitchingGroundOuts: v.nullable(v.number()),
    PitchingHitByPitch: v.nullable(v.number()),
    PitchingHits: v.nullable(v.number()),
    PitchingHolds: v.nullable(v.number()),
    PitchingHomeRuns: v.nullable(v.number()),
    PitchingInningStarted: v.nullable(v.pipe(v.number(), v.integer())),
    PitchingIntentionalWalks: v.nullable(v.number()),
    PitchingLineOuts: v.nullable(v.number()),
    PitchingNoHitters: v.nullable(v.number()),
    PitchingOnBasePercentage: v.nullable(v.number()),
    PitchingOnBasePlusSlugging: v.nullable(v.number()),
    PitchingPerfectGames: v.nullable(v.number()),
    PitchingPlateAppearances: v.nullable(v.number()),
    PitchingPopOuts: v.nullable(v.number()),
    PitchingQualityStarts: v.nullable(v.number()),
    PitchingReachedOnError: v.nullable(v.number()),
    PitchingRuns: v.nullable(v.number()),
    PitchingSacrificeFlies: v.nullable(v.number()),
    PitchingSacrifices: v.nullable(v.number()),
    PitchingShutOuts: v.nullable(v.number()),
    PitchingSingles: v.nullable(v.number()),
    PitchingSluggingPercentage: v.nullable(v.number()),
    PitchingStrikeouts: v.nullable(v.number()),
    PitchingStrikeoutsPerNineInnings: v.nullable(v.number()),
    PitchingTotalBases: v.nullable(v.number()),
    PitchingTriples: v.nullable(v.number()),
    PitchingWalks: v.nullable(v.number()),
    PitchingWalksPerNineInnings: v.nullable(v.number()),
    PitchingWeightedOnBasePercentage: v.nullable(v.number()),
    PlateAppearances: v.nullable(v.number()),
    PopOuts: v.nullable(v.number()),
    ReachedOnError: v.nullable(v.number()),
    Runs: v.nullable(v.number()),
    RunsBattedIn: v.nullable(v.number()),
    SacrificeFlies: v.nullable(v.number()),
    Sacrifices: v.nullable(v.number()),
    Saves: v.nullable(v.number()),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    Singles: v.nullable(v.number()),
    SluggingPercentage: v.nullable(v.number()),
    StatID: v.pipe(v.number(), v.integer()),
    StolenBases: v.nullable(v.number()),
    Strikeouts: v.nullable(v.number()),
    SubstituteBattingOrder: v.nullable(v.pipe(v.number(), v.integer())),
    SubstituteBattingOrderSequence: v.nullable(v.pipe(v.number(), v.integer())),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    TotalBases: v.nullable(v.number()),
    TotalOutsPitched: v.nullable(v.number()),
    Triples: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    Walks: v.nullable(v.number()),
    WalksHitsPerInningsPitched: v.nullable(v.number()),
    WeightedOnBasePercentage: v.nullable(v.number()),
    Wins: v.nullable(v.number()),
  }),
)

export type TeamGame = v.InferOutput<typeof TeamGameSchema>

export const BoxScoreSchema = v.partial(
  v.object({
    Game: GameSchema,
    Innings: v.array(InningSchema),
    PlayerGames: v.array(PlayerGameSchema),
    TeamGames: v.array(TeamGameSchema),
  }),
)

export type BoxScore = v.InferOutput<typeof BoxScoreSchema>

export const DfsSlateGameSchema = v.partial(
  v.object({
    Game: GameSchema,
    GameID: v.nullable(v.pipe(v.number(), v.integer())),
    OperatorGameID: v.nullable(v.pipe(v.number(), v.integer())),
    RemovedByOperator: v.nullable(v.boolean()),
    SlateGameID: v.pipe(v.number(), v.integer()),
    SlateID: v.pipe(v.number(), v.integer()),
  }),
)

export type DfsSlateGame = v.InferOutput<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = v.partial(
  v.object({
    OperatorPlayerID: v.nullable(v.string()),
    OperatorPlayerName: v.nullable(v.string()),
    OperatorPosition: v.nullable(v.string()),
    OperatorRosterSlots: v.array(v.nullable(v.string())),
    OperatorSalary: v.nullable(v.pipe(v.number(), v.integer())),
    OperatorSlatePlayerID: v.nullable(v.string()),
    PlayerGameProjectionStatID: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    RemovedByOperator: v.nullable(v.boolean()),
    SlateGameID: v.nullable(v.pipe(v.number(), v.integer())),
    SlateID: v.pipe(v.number(), v.integer()),
    SlatePlayerID: v.pipe(v.number(), v.integer()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type DfsSlatePlayer = v.InferOutput<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = v.partial(
  v.object({
    DfsSlateGames: v.array(DfsSlateGameSchema),
    DfsSlatePlayers: v.array(DfsSlatePlayerSchema),
    IsMultiDaySlate: v.nullable(v.boolean()),
    NumberOfGames: v.nullable(v.pipe(v.number(), v.integer())),
    Operator: v.nullable(v.string()),
    OperatorDay: v.nullable(v.string()),
    OperatorGameType: v.nullable(v.string()),
    OperatorName: v.nullable(v.string()),
    OperatorSlateID: v.nullable(v.pipe(v.number(), v.integer())),
    OperatorStartTime: v.nullable(v.string()),
    RemovedByOperator: v.nullable(v.boolean()),
    SalaryCap: v.nullable(v.pipe(v.number(), v.integer())),
    SlateID: v.pipe(v.number(), v.integer()),
    SlateRosterSlots: v.array(v.nullable(v.string())),
  }),
)

export type DfsSlate = v.InferOutput<typeof DfsSlateSchema>

export const NewsSchema = v.partial(
  v.object({
    Author: v.nullable(v.string()),
    Categories: v.nullable(v.string()),
    Content: v.nullable(v.string()),
    NewsID: v.pipe(v.number(), v.integer()),
    OriginalSource: v.nullable(v.string()),
    OriginalSourceUrl: v.nullable(v.string()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    PlayerID2: v.nullable(v.pipe(v.number(), v.integer())),
    Source: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    Team2: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    TeamID2: v.nullable(v.pipe(v.number(), v.integer())),
    TermsOfUse: v.nullable(v.string()),
    TimeAgo: v.nullable(v.string()),
    Title: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
    Url: v.nullable(v.string()),
  }),
)

export type News = v.InferOutput<typeof NewsSchema>

export const PlayerSchema = v.partial(
  v.object({
    BatHand: v.nullable(v.string()),
    BirthCity: v.nullable(v.string()),
    BirthCountry: v.nullable(v.string()),
    BirthDate: v.nullable(v.string()),
    BirthState: v.nullable(v.string()),
    College: v.nullable(v.string()),
    DraftKingsName: v.nullable(v.string()),
    DraftKingsPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Experience: v.nullable(v.string()),
    FanDuelName: v.nullable(v.string()),
    FanDuelPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyAlarmPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    FantasyDraftName: v.nullable(v.string()),
    FantasyDraftPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    FirstName: v.nullable(v.string()),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Height: v.nullable(v.pipe(v.number(), v.integer())),
    HighSchool: v.nullable(v.string()),
    InjuryBodyPart: v.nullable(v.string()),
    InjuryNotes: v.nullable(v.string()),
    InjuryStartDate: v.nullable(v.string()),
    InjuryStatus: v.nullable(v.string()),
    Jersey: v.nullable(v.pipe(v.number(), v.integer())),
    LastName: v.nullable(v.string()),
    MLBAMID: v.nullable(v.pipe(v.number(), v.integer())),
    PhotoUrl: v.nullable(v.string()),
    PlayerID: v.pipe(v.number(), v.integer()),
    Position: v.nullable(v.string()),
    PositionCategory: v.nullable(v.string()),
    ProDebut: v.nullable(v.string()),
    RotoWirePlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    RotoworldPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Salary: v.nullable(v.pipe(v.number(), v.integer())),
    SportRadarPlayerID: v.nullable(v.string()),
    SportsDataID: v.nullable(v.string()),
    SportsDirectPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    StatsPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Status: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    ThrowHand: v.nullable(v.string()),
    UpcomingGameID: v.nullable(v.pipe(v.number(), v.integer())),
    UsaTodayHeadshotNoBackgroundUpdated: v.nullable(v.string()),
    UsaTodayHeadshotNoBackgroundUrl: v.nullable(v.string()),
    UsaTodayHeadshotUpdated: v.nullable(v.string()),
    UsaTodayHeadshotUrl: v.nullable(v.string()),
    UsaTodayPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Weight: v.nullable(v.pipe(v.number(), v.integer())),
    XmlTeamPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    YahooName: v.nullable(v.string()),
    YahooPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const PlayerSeasonSchema = v.partial(
  v.object({
    AtBats: v.nullable(v.number()),
    AuctionValue: v.nullable(v.pipe(v.number(), v.integer())),
    AverageDraftPosition: v.nullable(v.number()),
    BallsInPlay: v.nullable(v.number()),
    BattingAverage: v.nullable(v.number()),
    BattingAverageOnBallsInPlay: v.nullable(v.number()),
    BattingOrder: v.nullable(v.pipe(v.number(), v.integer())),
    BattingOrderConfirmed: v.nullable(v.boolean()),
    CaughtStealing: v.nullable(v.number()),
    DoublePlays: v.nullable(v.number()),
    Doubles: v.nullable(v.number()),
    EarnedRunAverage: v.nullable(v.number()),
    Errors: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsBatting: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsFantasyDraft: v.nullable(v.number()),
    FantasyPointsPitching: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldingIndependentPitching: v.nullable(v.number()),
    FlyOuts: v.nullable(v.number()),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    GrandSlams: v.nullable(v.number()),
    GroundIntoDoublePlay: v.nullable(v.number()),
    GroundOuts: v.nullable(v.number()),
    HitByPitch: v.nullable(v.number()),
    Hits: v.nullable(v.number()),
    HomeRuns: v.nullable(v.number()),
    InningsPitchedDecimal: v.nullable(v.number()),
    InningsPitchedFull: v.nullable(v.number()),
    InningsPitchedOuts: v.nullable(v.number()),
    IntentionalWalks: v.nullable(v.number()),
    IsolatedPower: v.nullable(v.number()),
    LeftOnBase: v.nullable(v.number()),
    LineOuts: v.nullable(v.number()),
    Losses: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    OnBasePercentage: v.nullable(v.number()),
    OnBasePlusSlugging: v.nullable(v.number()),
    Outs: v.nullable(v.number()),
    PitchesSeen: v.nullable(v.number()),
    PitchesThrown: v.nullable(v.number()),
    PitchesThrownStrikes: v.nullable(v.number()),
    PitchingBallsInPlay: v.nullable(v.number()),
    PitchingBattingAverageAgainst: v.nullable(v.number()),
    PitchingBattingAverageOnBallsInPlay: v.nullable(v.number()),
    PitchingBlownSaves: v.nullable(v.number()),
    PitchingCatchersInterference: v.nullable(v.number()),
    PitchingCompleteGames: v.nullable(v.number()),
    PitchingDoublePlays: v.nullable(v.number()),
    PitchingDoubles: v.nullable(v.number()),
    PitchingEarnedRuns: v.nullable(v.number()),
    PitchingFlyOuts: v.nullable(v.number()),
    PitchingGrandSlams: v.nullable(v.number()),
    PitchingGroundIntoDoublePlay: v.nullable(v.number()),
    PitchingGroundOuts: v.nullable(v.number()),
    PitchingHitByPitch: v.nullable(v.number()),
    PitchingHits: v.nullable(v.number()),
    PitchingHolds: v.nullable(v.number()),
    PitchingHomeRuns: v.nullable(v.number()),
    PitchingInningStarted: v.nullable(v.pipe(v.number(), v.integer())),
    PitchingIntentionalWalks: v.nullable(v.number()),
    PitchingLineOuts: v.nullable(v.number()),
    PitchingNoHitters: v.nullable(v.number()),
    PitchingOnBasePercentage: v.nullable(v.number()),
    PitchingOnBasePlusSlugging: v.nullable(v.number()),
    PitchingPerfectGames: v.nullable(v.number()),
    PitchingPlateAppearances: v.nullable(v.number()),
    PitchingPopOuts: v.nullable(v.number()),
    PitchingQualityStarts: v.nullable(v.number()),
    PitchingReachedOnError: v.nullable(v.number()),
    PitchingRuns: v.nullable(v.number()),
    PitchingSacrificeFlies: v.nullable(v.number()),
    PitchingSacrifices: v.nullable(v.number()),
    PitchingShutOuts: v.nullable(v.number()),
    PitchingSingles: v.nullable(v.number()),
    PitchingSluggingPercentage: v.nullable(v.number()),
    PitchingStrikeouts: v.nullable(v.number()),
    PitchingStrikeoutsPerNineInnings: v.nullable(v.number()),
    PitchingTotalBases: v.nullable(v.number()),
    PitchingTriples: v.nullable(v.number()),
    PitchingWalks: v.nullable(v.number()),
    PitchingWalksPerNineInnings: v.nullable(v.number()),
    PitchingWeightedOnBasePercentage: v.nullable(v.number()),
    PlateAppearances: v.nullable(v.number()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    PopOuts: v.nullable(v.number()),
    Position: v.nullable(v.string()),
    PositionCategory: v.nullable(v.string()),
    ReachedOnError: v.nullable(v.number()),
    Runs: v.nullable(v.number()),
    RunsBattedIn: v.nullable(v.number()),
    SacrificeFlies: v.nullable(v.number()),
    Sacrifices: v.nullable(v.number()),
    Saves: v.nullable(v.number()),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    Singles: v.nullable(v.number()),
    SluggingPercentage: v.nullable(v.number()),
    Started: v.nullable(v.pipe(v.number(), v.integer())),
    StatID: v.pipe(v.number(), v.integer()),
    StolenBases: v.nullable(v.number()),
    Strikeouts: v.nullable(v.number()),
    SubstituteBattingOrder: v.nullable(v.pipe(v.number(), v.integer())),
    SubstituteBattingOrderSequence: v.nullable(v.pipe(v.number(), v.integer())),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    TotalBases: v.nullable(v.number()),
    TotalOutsPitched: v.nullable(v.number()),
    Triples: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    Walks: v.nullable(v.number()),
    WalksHitsPerInningsPitched: v.nullable(v.number()),
    WeightedOnBasePercentage: v.nullable(v.number()),
    Wins: v.nullable(v.number()),
  }),
)

export type PlayerSeason = v.InferOutput<typeof PlayerSeasonSchema>

export const SeasonSchema = v.partial(
  v.object({
    ApiSeason: v.nullable(v.string()),
    PostSeasonStartDate: v.nullable(v.string()),
    RegularSeasonStartDate: v.nullable(v.string()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.nullable(v.string()),
  }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const StadiumSchema = v.partial(
  v.object({
    Active: v.boolean(),
    Altitude: v.nullable(v.pipe(v.number(), v.integer())),
    Capacity: v.nullable(v.pipe(v.number(), v.integer())),
    CenterField: v.nullable(v.pipe(v.number(), v.integer())),
    City: v.nullable(v.string()),
    Country: v.nullable(v.string()),
    GeoLat: v.nullable(v.number()),
    GeoLong: v.nullable(v.number()),
    HomePlateDirection: v.nullable(v.pipe(v.number(), v.integer())),
    LeftCenterField: v.nullable(v.pipe(v.number(), v.integer())),
    LeftField: v.nullable(v.pipe(v.number(), v.integer())),
    MidLeftCenterField: v.nullable(v.pipe(v.number(), v.integer())),
    MidLeftField: v.nullable(v.pipe(v.number(), v.integer())),
    MidRightCenterField: v.nullable(v.pipe(v.number(), v.integer())),
    MidRightField: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    RightCenterField: v.nullable(v.pipe(v.number(), v.integer())),
    RightField: v.nullable(v.pipe(v.number(), v.integer())),
    StadiumID: v.pipe(v.number(), v.integer()),
    State: v.nullable(v.string()),
    Surface: v.nullable(v.string()),
    Type: v.nullable(v.string()),
  }),
)

export type Stadium = v.InferOutput<typeof StadiumSchema>

export const StandingSchema = v.partial(
  v.object({
    AwayLosses: v.nullable(v.pipe(v.number(), v.integer())),
    AwayWins: v.nullable(v.pipe(v.number(), v.integer())),
    City: v.nullable(v.string()),
    DayLosses: v.nullable(v.pipe(v.number(), v.integer())),
    DayWins: v.nullable(v.pipe(v.number(), v.integer())),
    Division: v.nullable(v.string()),
    DivisionLosses: v.nullable(v.pipe(v.number(), v.integer())),
    DivisionRank: v.nullable(v.pipe(v.number(), v.integer())),
    DivisionWins: v.nullable(v.pipe(v.number(), v.integer())),
    GamesBehind: v.nullable(v.number()),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeLosses: v.nullable(v.pipe(v.number(), v.integer())),
    HomeWins: v.nullable(v.pipe(v.number(), v.integer())),
    Key: v.nullable(v.string()),
    LastTenGamesLosses: v.nullable(v.pipe(v.number(), v.integer())),
    LastTenGamesWins: v.nullable(v.pipe(v.number(), v.integer())),
    League: v.nullable(v.string()),
    LeagueRank: v.nullable(v.pipe(v.number(), v.integer())),
    Losses: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    NightLosses: v.nullable(v.pipe(v.number(), v.integer())),
    NightWins: v.nullable(v.pipe(v.number(), v.integer())),
    Percentage: v.nullable(v.number()),
    RunsAgainst: v.nullable(v.pipe(v.number(), v.integer())),
    RunsScored: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    Streak: v.nullable(v.string()),
    TeamID: v.pipe(v.number(), v.integer()),
    WildCardGamesBehind: v.nullable(v.number()),
    WildCardRank: v.nullable(v.pipe(v.number(), v.integer())),
    Wins: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Standing = v.InferOutput<typeof StandingSchema>

export const TeamSchema = v.partial(
  v.object({
    Active: v.boolean(),
    City: v.nullable(v.string()),
    Division: v.nullable(v.string()),
    GlobalTeamID: v.pipe(v.number(), v.integer()),
    Key: v.nullable(v.string()),
    League: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    PrimaryColor: v.nullable(v.string()),
    QuaternaryColor: v.nullable(v.string()),
    SecondaryColor: v.nullable(v.string()),
    StadiumID: v.nullable(v.pipe(v.number(), v.integer())),
    TeamID: v.pipe(v.number(), v.integer()),
    TertiaryColor: v.nullable(v.string()),
    WikipediaLogoUrl: v.nullable(v.string()),
    WikipediaWordMarkUrl: v.nullable(v.string()),
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamSeasonSchema = v.partial(
  v.object({
    AtBats: v.nullable(v.number()),
    BallsInPlay: v.nullable(v.number()),
    BattingAverage: v.nullable(v.number()),
    BattingAverageOnBallsInPlay: v.nullable(v.number()),
    BattingOrderConfirmed: v.nullable(v.boolean()),
    CaughtStealing: v.nullable(v.number()),
    DoublePlays: v.nullable(v.number()),
    Doubles: v.nullable(v.number()),
    EarnedRunAverage: v.nullable(v.number()),
    Errors: v.nullable(v.number()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsBatting: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FantasyPointsFanDuel: v.nullable(v.number()),
    FantasyPointsFantasyDraft: v.nullable(v.number()),
    FantasyPointsPitching: v.nullable(v.number()),
    FantasyPointsYahoo: v.nullable(v.number()),
    FieldingIndependentPitching: v.nullable(v.number()),
    FlyOuts: v.nullable(v.number()),
    Games: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    GrandSlams: v.nullable(v.number()),
    GroundIntoDoublePlay: v.nullable(v.number()),
    GroundOuts: v.nullable(v.number()),
    HitByPitch: v.nullable(v.number()),
    Hits: v.nullable(v.number()),
    HomeRuns: v.nullable(v.number()),
    InningsPitchedDecimal: v.nullable(v.number()),
    InningsPitchedFull: v.nullable(v.number()),
    InningsPitchedOuts: v.nullable(v.number()),
    IntentionalWalks: v.nullable(v.number()),
    IsolatedPower: v.nullable(v.number()),
    LeftOnBase: v.nullable(v.number()),
    LineOuts: v.nullable(v.number()),
    Losses: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    OnBasePercentage: v.nullable(v.number()),
    OnBasePlusSlugging: v.nullable(v.number()),
    Outs: v.nullable(v.number()),
    PitchesSeen: v.nullable(v.number()),
    PitchesThrown: v.nullable(v.number()),
    PitchesThrownStrikes: v.nullable(v.number()),
    PitchingBallsInPlay: v.nullable(v.number()),
    PitchingBattingAverageAgainst: v.nullable(v.number()),
    PitchingBattingAverageOnBallsInPlay: v.nullable(v.number()),
    PitchingBlownSaves: v.nullable(v.number()),
    PitchingCatchersInterference: v.nullable(v.number()),
    PitchingCompleteGames: v.nullable(v.number()),
    PitchingDoublePlays: v.nullable(v.number()),
    PitchingDoubles: v.nullable(v.number()),
    PitchingEarnedRuns: v.nullable(v.number()),
    PitchingFlyOuts: v.nullable(v.number()),
    PitchingGrandSlams: v.nullable(v.number()),
    PitchingGroundIntoDoublePlay: v.nullable(v.number()),
    PitchingGroundOuts: v.nullable(v.number()),
    PitchingHitByPitch: v.nullable(v.number()),
    PitchingHits: v.nullable(v.number()),
    PitchingHolds: v.nullable(v.number()),
    PitchingHomeRuns: v.nullable(v.number()),
    PitchingInningStarted: v.nullable(v.pipe(v.number(), v.integer())),
    PitchingIntentionalWalks: v.nullable(v.number()),
    PitchingLineOuts: v.nullable(v.number()),
    PitchingNoHitters: v.nullable(v.number()),
    PitchingOnBasePercentage: v.nullable(v.number()),
    PitchingOnBasePlusSlugging: v.nullable(v.number()),
    PitchingPerfectGames: v.nullable(v.number()),
    PitchingPlateAppearances: v.nullable(v.number()),
    PitchingPopOuts: v.nullable(v.number()),
    PitchingQualityStarts: v.nullable(v.number()),
    PitchingReachedOnError: v.nullable(v.number()),
    PitchingRuns: v.nullable(v.number()),
    PitchingSacrificeFlies: v.nullable(v.number()),
    PitchingSacrifices: v.nullable(v.number()),
    PitchingShutOuts: v.nullable(v.number()),
    PitchingSingles: v.nullable(v.number()),
    PitchingSluggingPercentage: v.nullable(v.number()),
    PitchingStrikeouts: v.nullable(v.number()),
    PitchingStrikeoutsPerNineInnings: v.nullable(v.number()),
    PitchingTotalBases: v.nullable(v.number()),
    PitchingTriples: v.nullable(v.number()),
    PitchingWalks: v.nullable(v.number()),
    PitchingWalksPerNineInnings: v.nullable(v.number()),
    PitchingWeightedOnBasePercentage: v.nullable(v.number()),
    PlateAppearances: v.nullable(v.number()),
    PopOuts: v.nullable(v.number()),
    ReachedOnError: v.nullable(v.number()),
    Runs: v.nullable(v.number()),
    RunsBattedIn: v.nullable(v.number()),
    SacrificeFlies: v.nullable(v.number()),
    Sacrifices: v.nullable(v.number()),
    Saves: v.nullable(v.number()),
    Season: v.nullable(v.pipe(v.number(), v.integer())),
    SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
    Singles: v.nullable(v.number()),
    SluggingPercentage: v.nullable(v.number()),
    StatID: v.pipe(v.number(), v.integer()),
    StolenBases: v.nullable(v.number()),
    Strikeouts: v.nullable(v.number()),
    SubstituteBattingOrder: v.nullable(v.pipe(v.number(), v.integer())),
    SubstituteBattingOrderSequence: v.nullable(v.pipe(v.number(), v.integer())),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    TotalBases: v.nullable(v.number()),
    TotalOutsPitched: v.nullable(v.number()),
    Triples: v.nullable(v.number()),
    Updated: v.nullable(v.string()),
    Walks: v.nullable(v.number()),
    WalksHitsPerInningsPitched: v.nullable(v.number()),
    WeightedOnBasePercentage: v.nullable(v.number()),
    Wins: v.nullable(v.number()),
  }),
)

export type TeamSeason = v.InferOutput<typeof TeamSeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatAllTeamsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(TeamSchema),
})

export const getFormatAreAnyGamesInProgressHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.boolean(),
})

export const getFormatBoxScoreGameidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }),
  response: BoxScoreSchema,
})

export const getFormatBoxScoresDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(BoxScoreSchema),
})

export const getFormatBoxScoresDeltaDateMinutesHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    date: v.string(),
    minutes: v.string(),
  }),
  response: v.array(BoxScoreSchema),
})

export const getFormatCurrentSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: SeasonSchema,
})

export const getFormatDfsSlatesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(DfsSlateSchema),
})

export const getFormatFreeAgentsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(PlayerSchema),
})

export const getFormatGamesSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatGamesByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(GameSchema),
})

export const getFormatHitterVsPitcherHitteridPitcheridHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    hitterid: v.string(),
    pitcherid: v.string(),
  }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatNewsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(NewsSchema),
})

export const getFormatNewsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(NewsSchema),
})

export const getFormatNewsByPlayerIDPlayeridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
  response: v.array(NewsSchema),
})

export const getFormatPlayerPlayeridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), playerid: v.string() }),
  response: PlayerSchema,
})

export const getFormatPlayerGameStatsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(PlayerGameSchema),
})

export const getFormatPlayerGameStatsByPlayerDatePlayeridHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    date: v.string(),
    playerid: v.string(),
  }),
  response: PlayerGameSchema,
})

export const getFormatPlayerGameStatsBySeasonSeasonPlayeridNumberofgamesHandler = defineHandler({
  param: v.object({
    format: v.picklist(['JSON', 'XML']),
    season: v.string(),
    playerid: v.string(),
    numberofgames: v.string(),
  }),
  response: v.array(PlayerGameSchema),
})

export const getFormatPlayerSeasonAwayStatsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonHomeStatsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonSplitStatsSeasonSplitHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    split: v.optional(v.picklist(['L', 'R', 'S']), 'L'),
  }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonStatsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonStatsByPlayerSeasonPlayeridHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    playerid: v.string(),
  }),
  response: PlayerSeasonSchema,
})

export const getFormatPlayerSeasonStatsByTeamSeasonTeamHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    team: v.string(),
  }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatPlayerSeasonStatsSplitByTeamSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatPlayersHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(PlayerSchema),
})

export const getFormatPlayersTeamHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), team: v.string() }),
  response: v.array(PlayerSchema),
})

export const getFormatStadiumsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(StadiumSchema),
})

export const getFormatStandingsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(StandingSchema),
})

export const getFormatTeamGameStatsByDateDateHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), date: v.string() }),
  response: v.array(TeamGameSchema),
})

export const getFormatTeamGameStatsBySeasonSeasonTeamidNumberofgamesHandler = defineHandler({
  param: v.object({
    format: v.picklist(['JSON', 'XML']),
    season: v.string(),
    teamid: v.string(),
    numberofgames: v.string(),
  }),
  response: v.array(TeamGameSchema),
})

export const getFormatTeamHittersVsPitcherGameidTeamHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    gameid: v.string(),
    team: v.string(),
  }),
  response: v.array(PlayerSeasonSchema),
})

export const getFormatTeamSeasonStatsSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), season: v.string() }),
  response: v.array(TeamSeasonSchema),
})

export const getFormatTeamsHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML') }),
  response: v.array(TeamSchema),
})
