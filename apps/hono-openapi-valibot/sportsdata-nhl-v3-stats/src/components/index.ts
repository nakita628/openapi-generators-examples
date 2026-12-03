import * as v from 'valibot'

export const PenaltySchema = v.pipe(
  v.partial(
    v.object({
      BenchPenaltyServedByPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      Description: v.nullable(v.string()),
      DrawnByPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      DrawnByTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      IsBenchPenalty: v.nullable(v.boolean()),
      PenalizedPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      PenalizedTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      PenaltyID: v.pipe(v.number(), v.integer()),
      PenaltyMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      PeriodID: v.pipe(v.number(), v.integer()),
      Sequence: v.nullable(v.pipe(v.number(), v.integer())),
      TimeRemainingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      TimeRemainingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'Penalty' }),
)

export type Penalty = v.InferOutput<typeof PenaltySchema>

export const ScoringPlaySchema = v.pipe(
  v.partial(
    v.object({
      AllowedByTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      AssistedByPlayerID1: v.nullable(v.pipe(v.number(), v.integer())),
      AssistedByPlayerID2: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
      EmptyNet: v.nullable(v.boolean()),
      HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
      PeriodID: v.pipe(v.number(), v.integer()),
      PowerPlay: v.nullable(v.boolean()),
      ScoredByPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      ScoredByTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      ScoringPlayID: v.pipe(v.number(), v.integer()),
      Sequence: v.nullable(v.pipe(v.number(), v.integer())),
      ShortHanded: v.nullable(v.boolean()),
      TimeRemainingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      TimeRemainingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'ScoringPlay' }),
)

export type ScoringPlay = v.InferOutput<typeof ScoringPlaySchema>

export const PeriodSchema = v.pipe(
  v.partial(
    v.object({
      AwayScore: v.nullable(v.pipe(v.number(), v.integer())),
      GameID: v.pipe(v.number(), v.integer()),
      HomeScore: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      Penalties: v.array(PenaltySchema),
      PeriodID: v.pipe(v.number(), v.integer()),
      ScoringPlays: v.array(ScoringPlaySchema),
    }),
  ),
  v.metadata({ ref: 'Period' }),
)

export type Period = v.InferOutput<typeof PeriodSchema>

export const SeriesSchema = v.pipe(
  v.partial(
    v.object({
      AwayTeamWins: v.pipe(v.number(), v.integer()),
      GameNumber: v.pipe(v.number(), v.integer()),
      HomeTeamWins: v.pipe(v.number(), v.integer()),
      MaxLength: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Series' }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

export const GameSchema = v.pipe(
  v.partial(
    v.object({
      Attendance: v.nullable(v.pipe(v.number(), v.integer())),
      AwayRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeam: v.nullable(v.string()),
      AwayTeamID: v.pipe(v.number(), v.integer()),
      AwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
      Channel: v.nullable(v.string()),
      DateTime: v.nullable(v.string()),
      DateTimeUTC: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      GameEndDateTime: v.nullable(v.string()),
      GameID: v.pipe(v.number(), v.integer()),
      GlobalAwayTeamID: v.pipe(v.number(), v.integer()),
      GlobalGameID: v.pipe(v.number(), v.integer()),
      GlobalHomeTeamID: v.pipe(v.number(), v.integer()),
      HomeRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeam: v.nullable(v.string()),
      HomeTeamID: v.pipe(v.number(), v.integer()),
      HomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
      IsClosed: v.nullable(v.boolean()),
      LastPlay: v.nullable(v.string()),
      NeutralVenue: v.nullable(v.boolean()),
      OverPayout: v.nullable(v.pipe(v.number(), v.integer())),
      OverUnder: v.nullable(v.number()),
      Period: v.nullable(v.string()),
      Periods: v.array(PeriodSchema),
      PointSpread: v.nullable(v.number()),
      PointSpreadAwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      PointSpreadHomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      Season: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      SeriesInfo: SeriesSchema,
      StadiumID: v.nullable(v.pipe(v.number(), v.integer())),
      Status: v.nullable(v.string()),
      TimeRemainingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      TimeRemainingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
      UnderPayout: v.nullable(v.pipe(v.number(), v.integer())),
      Updated: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Game' }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const PlayerGameSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      BenchPenaltyMinutes: v.nullable(v.number()),
      Blocks: v.nullable(v.number()),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      DraftKingsPosition: v.nullable(v.string()),
      DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
      EmptyNetGoals: v.nullable(v.number()),
      FaceoffsLost: v.nullable(v.number()),
      FaceoffsWon: v.nullable(v.number()),
      FanDuelPosition: v.nullable(v.string()),
      FanDuelSalary: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyDataSalary: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyDraftPosition: v.nullable(v.string()),
      FantasyDraftSalary: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsFantasyDraft: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      GameID: v.nullable(v.pipe(v.number(), v.integer())),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      Giveaways: v.nullable(v.number()),
      GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalOpponentID: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Goals: v.nullable(v.number()),
      GoaltendingGoalsAgainst: v.nullable(v.number()),
      GoaltendingLosses: v.nullable(v.number()),
      GoaltendingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingOvertimeLosses: v.nullable(v.number()),
      GoaltendingSaves: v.nullable(v.number()),
      GoaltendingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingShotsAgainst: v.nullable(v.number()),
      GoaltendingShutouts: v.nullable(v.number()),
      GoaltendingWins: v.nullable(v.number()),
      HatTricks: v.nullable(v.number()),
      Hits: v.nullable(v.number()),
      HomeOrAway: v.nullable(v.string()),
      InjuryBodyPart: v.nullable(v.string()),
      InjuryNotes: v.nullable(v.string()),
      InjuryStartDate: v.nullable(v.string()),
      InjuryStatus: v.nullable(v.string()),
      IsGameOver: v.boolean(),
      Minutes: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      Opponent: v.nullable(v.string()),
      OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
      OpponentPositionRank: v.nullable(v.pipe(v.number(), v.integer())),
      OpponentRank: v.nullable(v.pipe(v.number(), v.integer())),
      PenaltyMinutes: v.nullable(v.number()),
      PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      PlusMinus: v.nullable(v.number()),
      Position: v.nullable(v.string()),
      PowerPlayAssists: v.nullable(v.number()),
      PowerPlayGoals: v.nullable(v.number()),
      Season: v.nullable(v.pipe(v.number(), v.integer())),
      SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
      Seconds: v.nullable(v.pipe(v.number(), v.integer())),
      Shifts: v.nullable(v.number()),
      ShootoutGoals: v.nullable(v.number()),
      ShortHandedAssists: v.nullable(v.number()),
      ShortHandedGoals: v.nullable(v.number()),
      ShotsOnGoal: v.nullable(v.number()),
      Started: v.nullable(v.pipe(v.number(), v.integer())),
      StatID: v.pipe(v.number(), v.integer()),
      Takeaways: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Updated: v.nullable(v.string()),
      YahooPosition: v.nullable(v.string()),
      YahooSalary: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'PlayerGame' }),
)

export type PlayerGame = v.InferOutput<typeof PlayerGameSchema>

export const PlaySchema = v.pipe(
  v.partial(
    v.object({
      AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
      Category: v.nullable(v.string()),
      ClockMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      ClockSeconds: v.nullable(v.pipe(v.number(), v.integer())),
      Created: v.nullable(v.string()),
      Description: v.nullable(v.string()),
      FirstAssistedByPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
      Opponent: v.nullable(v.string()),
      OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
      OpposingPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      PeriodID: v.pipe(v.number(), v.integer()),
      PeriodName: v.nullable(v.string()),
      PlayID: v.pipe(v.number(), v.integer()),
      PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      PowerPlayTeam: v.nullable(v.string()),
      PowerPlayTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      SecondAssistedByPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      Sequence: v.pipe(v.number(), v.integer()),
      Team: v.nullable(v.string()),
      TeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Type: v.nullable(v.string()),
      Updated: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Play' }),
)

export type Play = v.InferOutput<typeof PlaySchema>

export const TeamGameSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      BenchPenaltyMinutes: v.nullable(v.number()),
      Blocks: v.nullable(v.number()),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      EmptyNetGoals: v.nullable(v.number()),
      FaceoffsLost: v.nullable(v.number()),
      FaceoffsWon: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsFantasyDraft: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      GameID: v.nullable(v.pipe(v.number(), v.integer())),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      Giveaways: v.nullable(v.number()),
      GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalOpponentID: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Goals: v.nullable(v.number()),
      GoaltendingGoalsAgainst: v.nullable(v.number()),
      GoaltendingLosses: v.nullable(v.number()),
      GoaltendingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingOvertimeLosses: v.nullable(v.number()),
      GoaltendingSaves: v.nullable(v.number()),
      GoaltendingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingShotsAgainst: v.nullable(v.number()),
      GoaltendingShutouts: v.nullable(v.number()),
      GoaltendingWins: v.nullable(v.number()),
      HatTricks: v.nullable(v.number()),
      Hits: v.nullable(v.number()),
      HomeOrAway: v.nullable(v.string()),
      IsGameOver: v.boolean(),
      Losses: v.nullable(v.pipe(v.number(), v.integer())),
      Minutes: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      Opponent: v.nullable(v.string()),
      OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
      OvertimeLosses: v.nullable(v.pipe(v.number(), v.integer())),
      PenaltyMinutes: v.nullable(v.number()),
      PlusMinus: v.nullable(v.number()),
      PowerPlayAssists: v.nullable(v.number()),
      PowerPlayGoals: v.nullable(v.number()),
      Season: v.nullable(v.pipe(v.number(), v.integer())),
      SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
      Seconds: v.nullable(v.pipe(v.number(), v.integer())),
      Shifts: v.nullable(v.number()),
      ShootoutGoals: v.nullable(v.number()),
      ShortHandedAssists: v.nullable(v.number()),
      ShortHandedGoals: v.nullable(v.number()),
      ShotsOnGoal: v.nullable(v.number()),
      Started: v.nullable(v.pipe(v.number(), v.integer())),
      StatID: v.pipe(v.number(), v.integer()),
      Takeaways: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Updated: v.nullable(v.string()),
      Wins: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'TeamGame' }),
)

export type TeamGame = v.InferOutput<typeof TeamGameSchema>

export const BoxScoreSchema = v.pipe(
  v.partial(
    v.object({
      Game: GameSchema,
      Periods: v.array(PeriodSchema),
      PlayerGames: v.array(PlayerGameSchema),
      ShootoutPlays: v.array(PlaySchema),
      TeamGames: v.array(TeamGameSchema),
    }),
  ),
  v.metadata({ ref: 'BoxScore' }),
)

export type BoxScore = v.InferOutput<typeof BoxScoreSchema>

export const DfsSlateGameSchema = v.pipe(
  v.partial(
    v.object({
      Game: GameSchema,
      GameID: v.nullable(v.pipe(v.number(), v.integer())),
      OperatorGameID: v.nullable(v.pipe(v.number(), v.integer())),
      RemovedByOperator: v.nullable(v.boolean()),
      SlateGameID: v.pipe(v.number(), v.integer()),
      SlateID: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'DfsSlateGame' }),
)

export type DfsSlateGame = v.InferOutput<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DfsSlatePlayer' }),
)

export type DfsSlatePlayer = v.InferOutput<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DfsSlate' }),
)

export type DfsSlate = v.InferOutput<typeof DfsSlateSchema>

export const NewsSchema = v.pipe(
  v.partial(
    v.object({
      Content: v.nullable(v.string()),
      NewsID: v.pipe(v.number(), v.integer()),
      PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      Source: v.nullable(v.string()),
      Team: v.nullable(v.string()),
      TeamID: v.nullable(v.pipe(v.number(), v.integer())),
      TermsOfUse: v.nullable(v.string()),
      Title: v.nullable(v.string()),
      Updated: v.nullable(v.string()),
      Url: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'News' }),
)

export type News = v.InferOutput<typeof NewsSchema>

export const OpponentSeasonSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      BenchPenaltyMinutes: v.nullable(v.number()),
      Blocks: v.nullable(v.number()),
      EmptyNetGoals: v.nullable(v.number()),
      FaceoffsLost: v.nullable(v.number()),
      FaceoffsWon: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsFantasyDraft: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      Giveaways: v.nullable(v.number()),
      GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Goals: v.nullable(v.number()),
      GoaltendingGoalsAgainst: v.nullable(v.number()),
      GoaltendingLosses: v.nullable(v.number()),
      GoaltendingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingOvertimeLosses: v.nullable(v.number()),
      GoaltendingSaves: v.nullable(v.number()),
      GoaltendingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingShotsAgainst: v.nullable(v.number()),
      GoaltendingShutouts: v.nullable(v.number()),
      GoaltendingWins: v.nullable(v.number()),
      HatTricks: v.nullable(v.number()),
      Hits: v.nullable(v.number()),
      Losses: v.nullable(v.pipe(v.number(), v.integer())),
      Minutes: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      OpponentPosition: v.nullable(v.string()),
      OvertimeLosses: v.nullable(v.pipe(v.number(), v.integer())),
      PenaltyMinutes: v.nullable(v.number()),
      PlusMinus: v.nullable(v.number()),
      PowerPlayAssists: v.nullable(v.number()),
      PowerPlayGoals: v.nullable(v.number()),
      Season: v.nullable(v.pipe(v.number(), v.integer())),
      SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
      Seconds: v.nullable(v.pipe(v.number(), v.integer())),
      Shifts: v.nullable(v.number()),
      ShootoutGoals: v.nullable(v.number()),
      ShortHandedAssists: v.nullable(v.number()),
      ShortHandedGoals: v.nullable(v.number()),
      ShotsOnGoal: v.nullable(v.number()),
      Started: v.nullable(v.pipe(v.number(), v.integer())),
      StatID: v.pipe(v.number(), v.integer()),
      Takeaways: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Updated: v.nullable(v.string()),
      Wins: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'OpponentSeason' }),
)

export type OpponentSeason = v.InferOutput<typeof OpponentSeasonSchema>

export const PlayerSchema = v.pipe(
  v.partial(
    v.object({
      BirthCity: v.nullable(v.string()),
      BirthDate: v.nullable(v.string()),
      BirthState: v.nullable(v.string()),
      Catches: v.nullable(v.string()),
      DepthChartOrder: v.nullable(v.pipe(v.number(), v.integer())),
      DepthChartPosition: v.nullable(v.string()),
      DraftKingsName: v.nullable(v.string()),
      DraftKingsPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      FanDuelName: v.nullable(v.string()),
      FanDuelPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyAlarmPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyDraftName: v.nullable(v.string()),
      FantasyDraftPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      FirstName: v.nullable(v.string()),
      GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Height: v.nullable(v.pipe(v.number(), v.integer())),
      InjuryBodyPart: v.nullable(v.string()),
      InjuryNotes: v.nullable(v.string()),
      InjuryStartDate: v.nullable(v.string()),
      InjuryStatus: v.nullable(v.string()),
      Jersey: v.nullable(v.pipe(v.number(), v.integer())),
      LastName: v.nullable(v.string()),
      PhotoUrl: v.nullable(v.string()),
      PlayerID: v.pipe(v.number(), v.integer()),
      Position: v.nullable(v.string()),
      RotoWirePlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      RotoworldPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      Shoots: v.nullable(v.string()),
      SportRadarPlayerID: v.nullable(v.string()),
      SportsDirectPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      StatsPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      Status: v.nullable(v.string()),
      Team: v.nullable(v.string()),
      TeamID: v.nullable(v.pipe(v.number(), v.integer())),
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
  ),
  v.metadata({ ref: 'Player' }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const PlayerLineSchema = v.pipe(
  v.partial(
    v.object({
      LineNumber: v.pipe(v.number(), v.integer()),
      LineType: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      Position: v.nullable(v.string()),
      Shoots: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PlayerLine' }),
)

export type PlayerLine = v.InferOutput<typeof PlayerLineSchema>

export const PlayerSeasonSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      BenchPenaltyMinutes: v.nullable(v.number()),
      Blocks: v.nullable(v.number()),
      EmptyNetGoals: v.nullable(v.number()),
      FaceoffsLost: v.nullable(v.number()),
      FaceoffsWon: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsFantasyDraft: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      Giveaways: v.nullable(v.number()),
      GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Goals: v.nullable(v.number()),
      GoaltendingGoalsAgainst: v.nullable(v.number()),
      GoaltendingLosses: v.nullable(v.number()),
      GoaltendingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingOvertimeLosses: v.nullable(v.number()),
      GoaltendingSaves: v.nullable(v.number()),
      GoaltendingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingShotsAgainst: v.nullable(v.number()),
      GoaltendingShutouts: v.nullable(v.number()),
      GoaltendingWins: v.nullable(v.number()),
      HatTricks: v.nullable(v.number()),
      Hits: v.nullable(v.number()),
      Minutes: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      PenaltyMinutes: v.nullable(v.number()),
      PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      PlusMinus: v.nullable(v.number()),
      Position: v.nullable(v.string()),
      PowerPlayAssists: v.nullable(v.number()),
      PowerPlayGoals: v.nullable(v.number()),
      Season: v.nullable(v.pipe(v.number(), v.integer())),
      SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
      Seconds: v.nullable(v.pipe(v.number(), v.integer())),
      Shifts: v.nullable(v.number()),
      ShootoutGoals: v.nullable(v.number()),
      ShortHandedAssists: v.nullable(v.number()),
      ShortHandedGoals: v.nullable(v.number()),
      ShotsOnGoal: v.nullable(v.number()),
      Started: v.nullable(v.pipe(v.number(), v.integer())),
      StatID: v.pipe(v.number(), v.integer()),
      Takeaways: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Updated: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PlayerSeason' }),
)

export type PlayerSeason = v.InferOutput<typeof PlayerSeasonSchema>

export const SeasonSchema = v.pipe(
  v.partial(
    v.object({
      ApiSeason: v.nullable(v.string()),
      Description: v.nullable(v.string()),
      EndYear: v.pipe(v.number(), v.integer()),
      PostSeasonStartDate: v.nullable(v.string()),
      RegularSeasonStartDate: v.nullable(v.string()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonType: v.nullable(v.string()),
      StartYear: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Season' }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const StadiumSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      Address: v.nullable(v.string()),
      Capacity: v.nullable(v.pipe(v.number(), v.integer())),
      City: v.nullable(v.string()),
      Country: v.nullable(v.string()),
      GeoLat: v.nullable(v.number()),
      GeoLong: v.nullable(v.number()),
      Name: v.nullable(v.string()),
      StadiumID: v.pipe(v.number(), v.integer()),
      State: v.nullable(v.string()),
      Zip: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Stadium' }),
)

export type Stadium = v.InferOutput<typeof StadiumSchema>

export const StandingSchema = v.pipe(
  v.partial(
    v.object({
      City: v.nullable(v.string()),
      Conference: v.nullable(v.string()),
      ConferenceLosses: v.nullable(v.pipe(v.number(), v.integer())),
      ConferenceRank: v.nullable(v.pipe(v.number(), v.integer())),
      ConferenceWins: v.nullable(v.pipe(v.number(), v.integer())),
      Division: v.nullable(v.string()),
      DivisionLosses: v.nullable(v.pipe(v.number(), v.integer())),
      DivisionRank: v.nullable(v.pipe(v.number(), v.integer())),
      DivisionWins: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Key: v.nullable(v.string()),
      Losses: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      OvertimeLosses: v.nullable(v.pipe(v.number(), v.integer())),
      Percentage: v.nullable(v.number()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      ShutoutWins: v.nullable(v.pipe(v.number(), v.integer())),
      TeamID: v.pipe(v.number(), v.integer()),
      Wins: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'Standing' }),
)

export type Standing = v.InferOutput<typeof StandingSchema>

export const TeamSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      City: v.nullable(v.string()),
      Conference: v.nullable(v.string()),
      Division: v.nullable(v.string()),
      GlobalTeamID: v.pipe(v.number(), v.integer()),
      Key: v.nullable(v.string()),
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
  ),
  v.metadata({ ref: 'Team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamLineSchema = v.pipe(
  v.partial(
    v.object({
      EvenStrengthLines: v.array(PlayerLineSchema),
      FullName: v.nullable(v.string()),
      Key: v.nullable(v.string()),
      PowerPlayLines: v.array(PlayerLineSchema),
      TeamID: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'TeamLine' }),
)

export type TeamLine = v.InferOutput<typeof TeamLineSchema>

export const TeamSeasonSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      BenchPenaltyMinutes: v.nullable(v.number()),
      Blocks: v.nullable(v.number()),
      EmptyNetGoals: v.nullable(v.number()),
      FaceoffsLost: v.nullable(v.number()),
      FaceoffsWon: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsFantasyDraft: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      Giveaways: v.nullable(v.number()),
      GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Goals: v.nullable(v.number()),
      GoaltendingGoalsAgainst: v.nullable(v.number()),
      GoaltendingLosses: v.nullable(v.number()),
      GoaltendingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingOvertimeLosses: v.nullable(v.number()),
      GoaltendingSaves: v.nullable(v.number()),
      GoaltendingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
      GoaltendingShotsAgainst: v.nullable(v.number()),
      GoaltendingShutouts: v.nullable(v.number()),
      GoaltendingWins: v.nullable(v.number()),
      HatTricks: v.nullable(v.number()),
      Hits: v.nullable(v.number()),
      Losses: v.nullable(v.pipe(v.number(), v.integer())),
      Minutes: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      OpponentPosition: v.nullable(v.string()),
      OpponentStat: OpponentSeasonSchema,
      OvertimeLosses: v.nullable(v.pipe(v.number(), v.integer())),
      PenaltyMinutes: v.nullable(v.number()),
      PlusMinus: v.nullable(v.number()),
      PowerPlayAssists: v.nullable(v.number()),
      PowerPlayGoals: v.nullable(v.number()),
      Season: v.nullable(v.pipe(v.number(), v.integer())),
      SeasonType: v.nullable(v.pipe(v.number(), v.integer())),
      Seconds: v.nullable(v.pipe(v.number(), v.integer())),
      Shifts: v.nullable(v.number()),
      ShootoutGoals: v.nullable(v.number()),
      ShortHandedAssists: v.nullable(v.number()),
      ShortHandedGoals: v.nullable(v.number()),
      ShotsOnGoal: v.nullable(v.number()),
      Started: v.nullable(v.pipe(v.number(), v.integer())),
      StatID: v.pipe(v.number(), v.integer()),
      Takeaways: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamID: v.nullable(v.pipe(v.number(), v.integer())),
      Updated: v.nullable(v.string()),
      Wins: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'TeamSeason' }),
)

export type TeamSeason = v.InferOutput<typeof TeamSeasonSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
