import * as v from 'valibot'

export const PlayoffAggregateScoreSchema = v.pipe(
  v.partial(
    v.object({
      Created: v.nullable(v.string()),
      TeamA_AggregateScore: v.pipe(v.number(), v.integer()),
      TeamA_Id: v.pipe(v.number(), v.integer()),
      TeamB_AggregateScore: v.pipe(v.number(), v.integer()),
      TeamB_Id: v.pipe(v.number(), v.integer()),
      Updated: v.nullable(v.string()),
      WinningTeamId: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'PlayoffAggregateScore' }),
)

export type PlayoffAggregateScore = v.InferOutput<typeof PlayoffAggregateScoreSchema>

export const GameSchema = v.pipe(
  v.partial(
    v.object({
      Attendance: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamCountryCode: v.nullable(v.string()),
      AwayTeamFormation: v.nullable(v.string()),
      AwayTeamId: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamKey: v.nullable(v.string()),
      AwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamName: v.nullable(v.string()),
      AwayTeamPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamScoreExtraTime: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamScorePenalty: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamScorePeriod1: v.nullable(v.pipe(v.number(), v.integer())),
      AwayTeamScorePeriod2: v.nullable(v.pipe(v.number(), v.integer())),
      Clock: v.nullable(v.pipe(v.number(), v.integer())),
      ClockDisplay: v.nullable(v.string()),
      ClockExtra: v.nullable(v.pipe(v.number(), v.integer())),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      DrawMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      GameId: v.pipe(v.number(), v.integer()),
      GlobalAwayTeamId: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalGameId: v.pipe(v.number(), v.integer()),
      GlobalHomeTeamId: v.nullable(v.pipe(v.number(), v.integer())),
      Group: v.nullable(v.string()),
      HomeTeamCountryCode: v.nullable(v.string()),
      HomeTeamFormation: v.nullable(v.string()),
      HomeTeamId: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamKey: v.nullable(v.string()),
      HomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamName: v.nullable(v.string()),
      HomeTeamPointSpreadPayout: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamScoreExtraTime: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamScorePenalty: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamScorePeriod1: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamScorePeriod2: v.nullable(v.pipe(v.number(), v.integer())),
      IsClosed: v.nullable(v.boolean()),
      OverPayout: v.nullable(v.pipe(v.number(), v.integer())),
      OverUnder: v.nullable(v.number()),
      Period: v.nullable(v.string()),
      PlayoffAggregateScore: PlayoffAggregateScoreSchema,
      PointSpread: v.nullable(v.number()),
      RoundId: v.pipe(v.number(), v.integer()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      Status: v.nullable(v.string()),
      UnderPayout: v.nullable(v.pipe(v.number(), v.integer())),
      Updated: v.nullable(v.string()),
      UpdatedUtc: v.nullable(v.string()),
      VenueId: v.nullable(v.pipe(v.number(), v.integer())),
      VenueType: v.nullable(v.string()),
      Week: v.nullable(v.pipe(v.number(), v.integer())),
      Winner: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Game' }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const PlayerSeasonSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      BlockedShots: v.nullable(v.number()),
      CornersWon: v.nullable(v.number()),
      Crosses: v.nullable(v.number()),
      DefenderCleanSheets: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsMondogoal: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      Fouled: v.nullable(v.number()),
      Fouls: v.nullable(v.number()),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalTeamId: v.nullable(v.pipe(v.number(), v.integer())),
      GoalkeeperCleanSheets: v.nullable(v.number()),
      GoalkeeperGoalsAgainst: v.nullable(v.number()),
      GoalkeeperSaves: v.nullable(v.number()),
      GoalkeeperSingleGoalAgainst: v.nullable(v.number()),
      GoalkeeperWins: v.nullable(v.number()),
      Goals: v.nullable(v.number()),
      Interceptions: v.nullable(v.number()),
      LastManTackle: v.nullable(v.number()),
      Minutes: v.nullable(v.number()),
      Name: v.nullable(v.string()),
      Offsides: v.nullable(v.number()),
      OpponentScore: v.nullable(v.number()),
      OwnGoals: v.nullable(v.number()),
      Passes: v.nullable(v.number()),
      PassesCompleted: v.nullable(v.number()),
      PenaltiesConceded: v.nullable(v.number()),
      PenaltiesWon: v.nullable(v.number()),
      PenaltyKickGoals: v.nullable(v.number()),
      PenaltyKickMisses: v.nullable(v.number()),
      PenaltyKickSaves: v.nullable(v.number()),
      PlayerId: v.nullable(v.pipe(v.number(), v.integer())),
      Position: v.nullable(v.string()),
      PositionCategory: v.nullable(v.string()),
      RedCards: v.nullable(v.number()),
      RoundId: v.nullable(v.pipe(v.number(), v.integer())),
      Score: v.nullable(v.number()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      ShortName: v.nullable(v.string()),
      Shots: v.nullable(v.number()),
      ShotsOnGoal: v.nullable(v.number()),
      Started: v.nullable(v.pipe(v.number(), v.integer())),
      StatId: v.pipe(v.number(), v.integer()),
      Tackles: v.nullable(v.number()),
      TacklesWon: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamId: v.nullable(v.pipe(v.number(), v.integer())),
      Touches: v.nullable(v.number()),
      Updated: v.nullable(v.string()),
      UpdatedUtc: v.nullable(v.string()),
      YellowCards: v.nullable(v.number()),
      YellowRedCards: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'PlayerSeason' }),
)

export type PlayerSeason = v.InferOutput<typeof PlayerSeasonSchema>

export const StandingSchema = v.pipe(
  v.partial(
    v.object({
      Draws: v.nullable(v.pipe(v.number(), v.integer())),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      GoalsAgainst: v.nullable(v.pipe(v.number(), v.integer())),
      GoalsDifferential: v.nullable(v.pipe(v.number(), v.integer())),
      GoalsScored: v.nullable(v.pipe(v.number(), v.integer())),
      Group: v.nullable(v.string()),
      Losses: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      Order: v.nullable(v.pipe(v.number(), v.integer())),
      Points: v.nullable(v.pipe(v.number(), v.integer())),
      RoundId: v.pipe(v.number(), v.integer()),
      Scope: v.nullable(v.string()),
      ShortName: v.nullable(v.string()),
      StandingId: v.pipe(v.number(), v.integer()),
      TeamId: v.pipe(v.number(), v.integer()),
      Wins: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'Standing' }),
)

export type Standing = v.InferOutput<typeof StandingSchema>

export const TeamSeasonSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      BlockedShots: v.nullable(v.number()),
      CornersWon: v.nullable(v.number()),
      Crosses: v.nullable(v.number()),
      DefenderCleanSheets: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsMondogoal: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      Fouled: v.nullable(v.number()),
      Fouls: v.nullable(v.number()),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalTeamId: v.nullable(v.pipe(v.number(), v.integer())),
      GoalkeeperCleanSheets: v.nullable(v.number()),
      GoalkeeperGoalsAgainst: v.nullable(v.number()),
      GoalkeeperSaves: v.nullable(v.number()),
      GoalkeeperSingleGoalAgainst: v.nullable(v.number()),
      GoalkeeperWins: v.nullable(v.number()),
      Goals: v.nullable(v.number()),
      Interceptions: v.nullable(v.number()),
      LastManTackle: v.nullable(v.number()),
      Minutes: v.nullable(v.number()),
      Name: v.nullable(v.string()),
      Offsides: v.nullable(v.number()),
      OpponentScore: v.nullable(v.number()),
      OwnGoals: v.nullable(v.number()),
      Passes: v.nullable(v.number()),
      PassesCompleted: v.nullable(v.number()),
      PenaltiesConceded: v.nullable(v.number()),
      PenaltiesWon: v.nullable(v.number()),
      PenaltyKickGoals: v.nullable(v.number()),
      PenaltyKickMisses: v.nullable(v.number()),
      PenaltyKickSaves: v.nullable(v.number()),
      Possession: v.nullable(v.number()),
      RedCards: v.nullable(v.number()),
      RoundId: v.nullable(v.pipe(v.number(), v.integer())),
      Score: v.nullable(v.number()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      Shots: v.nullable(v.number()),
      ShotsOnGoal: v.nullable(v.number()),
      StatId: v.pipe(v.number(), v.integer()),
      Tackles: v.nullable(v.number()),
      TacklesWon: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamId: v.nullable(v.pipe(v.number(), v.integer())),
      Touches: v.nullable(v.number()),
      Updated: v.nullable(v.string()),
      UpdatedUtc: v.nullable(v.string()),
      YellowCards: v.nullable(v.number()),
      YellowRedCards: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'TeamSeason' }),
)

export type TeamSeason = v.InferOutput<typeof TeamSeasonSchema>

export const RoundSchema = v.pipe(
  v.partial(
    v.object({
      CurrentRound: v.boolean(),
      CurrentWeek: v.nullable(v.pipe(v.number(), v.integer())),
      EndDate: v.nullable(v.string()),
      Games: v.array(GameSchema),
      Name: v.nullable(v.string()),
      PlayerSeasons: v.array(PlayerSeasonSchema),
      RoundId: v.pipe(v.number(), v.integer()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonId: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      Standings: v.array(StandingSchema),
      StartDate: v.nullable(v.string()),
      TeamSeasons: v.array(TeamSeasonSchema),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Round' }),
)

export type Round = v.InferOutput<typeof RoundSchema>

export const SeasonSchema = v.pipe(
  v.partial(
    v.object({
      CompetitionId: v.pipe(v.number(), v.integer()),
      CompetitionName: v.nullable(v.string()),
      CurrentSeason: v.boolean(),
      EndDate: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Rounds: v.array(RoundSchema),
      Season: v.pipe(v.number(), v.integer()),
      SeasonId: v.pipe(v.number(), v.integer()),
      StartDate: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Season' }),
)

export type Season = v.InferOutput<typeof SeasonSchema>

export const CompetitionSchema = v.pipe(
  v.partial(
    v.object({
      AreaId: v.pipe(v.number(), v.integer()),
      AreaName: v.nullable(v.string()),
      CompetitionId: v.pipe(v.number(), v.integer()),
      Format: v.nullable(v.string()),
      Gender: v.nullable(v.string()),
      Key: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Seasons: v.array(SeasonSchema),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Competition' }),
)

export type Competition = v.InferOutput<typeof CompetitionSchema>

export const AreaSchema = v.pipe(
  v.partial(
    v.object({
      AreaId: v.pipe(v.number(), v.integer()),
      Competitions: v.array(CompetitionSchema),
      CountryCode: v.nullable(v.string()),
      Name: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Area' }),
)

export type Area = v.InferOutput<typeof AreaSchema>

export const BookingSchema = v.pipe(
  v.partial(
    v.object({
      BookingId: v.pipe(v.number(), v.integer()),
      GameId: v.pipe(v.number(), v.integer()),
      GameMinute: v.nullable(v.pipe(v.number(), v.integer())),
      GameMinuteExtra: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      PlayerId: v.nullable(v.pipe(v.number(), v.integer())),
      TeamId: v.pipe(v.number(), v.integer()),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Booking' }),
)

export type Booking = v.InferOutput<typeof BookingSchema>

export const RefereeSchema = v.pipe(
  v.partial(
    v.object({
      FirstName: v.nullable(v.string()),
      LastName: v.nullable(v.string()),
      Nationality: v.nullable(v.string()),
      RefereeId: v.pipe(v.number(), v.integer()),
      ShortName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Referee' }),
)

export type Referee = v.InferOutput<typeof RefereeSchema>

export const CoachSchema = v.pipe(
  v.partial(
    v.object({
      CoachId: v.pipe(v.number(), v.integer()),
      FirstName: v.nullable(v.string()),
      LastName: v.nullable(v.string()),
      Nationality: v.nullable(v.string()),
      ShortName: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Coach' }),
)

export type Coach = v.InferOutput<typeof CoachSchema>

export const GoalSchema = v.pipe(
  v.partial(
    v.object({
      AssistedByPlayerId1: v.nullable(v.pipe(v.number(), v.integer())),
      AssistedByPlayerId2: v.nullable(v.pipe(v.number(), v.integer())),
      AssistedByPlayerName1: v.nullable(v.string()),
      AssistedByPlayerName2: v.nullable(v.string()),
      GameId: v.pipe(v.number(), v.integer()),
      GameMinute: v.nullable(v.pipe(v.number(), v.integer())),
      GameMinuteExtra: v.nullable(v.pipe(v.number(), v.integer())),
      GoalId: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      PlayerId: v.nullable(v.pipe(v.number(), v.integer())),
      TeamId: v.pipe(v.number(), v.integer()),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Goal' }),
)

export type Goal = v.InferOutput<typeof GoalSchema>

export const LineupSchema = v.pipe(
  v.partial(
    v.object({
      GameId: v.pipe(v.number(), v.integer()),
      GameMinute: v.nullable(v.pipe(v.number(), v.integer())),
      GameMinuteExtra: v.nullable(v.pipe(v.number(), v.integer())),
      LineupId: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      PitchPositionHorizontal: v.nullable(v.pipe(v.number(), v.integer())),
      PitchPositionVertical: v.nullable(v.pipe(v.number(), v.integer())),
      PlayerId: v.pipe(v.number(), v.integer()),
      Position: v.nullable(v.string()),
      ReplacedPlayerId: v.nullable(v.pipe(v.number(), v.integer())),
      ReplacedPlayerName: v.nullable(v.string()),
      TeamId: v.pipe(v.number(), v.integer()),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Lineup' }),
)

export type Lineup = v.InferOutput<typeof LineupSchema>

export const PenaltyShootoutSchema = v.pipe(
  v.partial(
    v.object({
      GameId: v.pipe(v.number(), v.integer()),
      Name: v.nullable(v.string()),
      Order: v.pipe(v.number(), v.integer()),
      PenaltyShootoutId: v.pipe(v.number(), v.integer()),
      PlayerId: v.nullable(v.pipe(v.number(), v.integer())),
      Position: v.nullable(v.string()),
      TeamId: v.pipe(v.number(), v.integer()),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'PenaltyShootout' }),
)

export type PenaltyShootout = v.InferOutput<typeof PenaltyShootoutSchema>

export const PlayerGameSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      BlockedShots: v.nullable(v.number()),
      Captain: v.nullable(v.boolean()),
      CornersWon: v.nullable(v.number()),
      Crosses: v.nullable(v.number()),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      DefenderCleanSheets: v.nullable(v.number()),
      DraftKingsPosition: v.nullable(v.string()),
      DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
      FanDuelPosition: v.nullable(v.string()),
      FanDuelSalary: v.nullable(v.pipe(v.number(), v.integer())),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsMondogoal: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      Fouled: v.nullable(v.number()),
      Fouls: v.nullable(v.number()),
      GameId: v.nullable(v.pipe(v.number(), v.integer())),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalGameId: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalOpponentId: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalTeamId: v.nullable(v.pipe(v.number(), v.integer())),
      GoalkeeperCleanSheets: v.nullable(v.number()),
      GoalkeeperGoalsAgainst: v.nullable(v.number()),
      GoalkeeperSaves: v.nullable(v.number()),
      GoalkeeperSingleGoalAgainst: v.nullable(v.number()),
      GoalkeeperWins: v.nullable(v.number()),
      Goals: v.nullable(v.number()),
      HomeOrAway: v.nullable(v.string()),
      InjuryBodyPart: v.nullable(v.string()),
      InjuryNotes: v.nullable(v.string()),
      InjuryStartDate: v.nullable(v.string()),
      InjuryStatus: v.nullable(v.string()),
      Interceptions: v.nullable(v.number()),
      IsGameOver: v.boolean(),
      Jersey: v.nullable(v.pipe(v.number(), v.integer())),
      LastManTackle: v.nullable(v.number()),
      Minutes: v.nullable(v.number()),
      MondogoalPosition: v.nullable(v.string()),
      MondogoalSalary: v.nullable(v.pipe(v.number(), v.integer())),
      Name: v.nullable(v.string()),
      Offsides: v.nullable(v.number()),
      Opponent: v.nullable(v.string()),
      OpponentId: v.nullable(v.pipe(v.number(), v.integer())),
      OpponentScore: v.nullable(v.number()),
      OwnGoals: v.nullable(v.number()),
      Passes: v.nullable(v.number()),
      PassesCompleted: v.nullable(v.number()),
      PenaltiesConceded: v.nullable(v.number()),
      PenaltiesWon: v.nullable(v.number()),
      PenaltyKickGoals: v.nullable(v.number()),
      PenaltyKickMisses: v.nullable(v.number()),
      PenaltyKickSaves: v.nullable(v.number()),
      PlayerId: v.nullable(v.pipe(v.number(), v.integer())),
      Position: v.nullable(v.string()),
      PositionCategory: v.nullable(v.string()),
      RedCards: v.nullable(v.number()),
      RoundId: v.nullable(v.pipe(v.number(), v.integer())),
      Score: v.nullable(v.number()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      ShortName: v.nullable(v.string()),
      Shots: v.nullable(v.number()),
      ShotsOnGoal: v.nullable(v.number()),
      Started: v.nullable(v.pipe(v.number(), v.integer())),
      StatId: v.pipe(v.number(), v.integer()),
      Suspension: v.nullable(v.boolean()),
      SuspensionReason: v.nullable(v.string()),
      Tackles: v.nullable(v.number()),
      TacklesWon: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamId: v.nullable(v.pipe(v.number(), v.integer())),
      Touches: v.nullable(v.number()),
      Updated: v.nullable(v.string()),
      UpdatedUtc: v.nullable(v.string()),
      YahooPosition: v.nullable(v.string()),
      YahooSalary: v.nullable(v.pipe(v.number(), v.integer())),
      YellowCards: v.nullable(v.number()),
      YellowRedCards: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'PlayerGame' }),
)

export type PlayerGame = v.InferOutput<typeof PlayerGameSchema>

export const TeamGameSchema = v.pipe(
  v.partial(
    v.object({
      Assists: v.nullable(v.number()),
      BlockedShots: v.nullable(v.number()),
      CornersWon: v.nullable(v.number()),
      Crosses: v.nullable(v.number()),
      DateTime: v.nullable(v.string()),
      Day: v.nullable(v.string()),
      DefenderCleanSheets: v.nullable(v.number()),
      FantasyPoints: v.nullable(v.number()),
      FantasyPointsDraftKings: v.nullable(v.number()),
      FantasyPointsFanDuel: v.nullable(v.number()),
      FantasyPointsMondogoal: v.nullable(v.number()),
      FantasyPointsYahoo: v.nullable(v.number()),
      Fouled: v.nullable(v.number()),
      Fouls: v.nullable(v.number()),
      GameId: v.nullable(v.pipe(v.number(), v.integer())),
      Games: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalGameId: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalOpponentId: v.nullable(v.pipe(v.number(), v.integer())),
      GlobalTeamId: v.nullable(v.pipe(v.number(), v.integer())),
      GoalkeeperCleanSheets: v.nullable(v.number()),
      GoalkeeperGoalsAgainst: v.nullable(v.number()),
      GoalkeeperSaves: v.nullable(v.number()),
      GoalkeeperSingleGoalAgainst: v.nullable(v.number()),
      GoalkeeperWins: v.nullable(v.number()),
      Goals: v.nullable(v.number()),
      HomeOrAway: v.nullable(v.string()),
      Interceptions: v.nullable(v.number()),
      IsGameOver: v.boolean(),
      LastManTackle: v.nullable(v.number()),
      Minutes: v.nullable(v.number()),
      Name: v.nullable(v.string()),
      Offsides: v.nullable(v.number()),
      Opponent: v.nullable(v.string()),
      OpponentId: v.nullable(v.pipe(v.number(), v.integer())),
      OpponentScore: v.nullable(v.number()),
      OwnGoals: v.nullable(v.number()),
      Passes: v.nullable(v.number()),
      PassesCompleted: v.nullable(v.number()),
      PenaltiesConceded: v.nullable(v.number()),
      PenaltiesWon: v.nullable(v.number()),
      PenaltyKickGoals: v.nullable(v.number()),
      PenaltyKickMisses: v.nullable(v.number()),
      PenaltyKickSaves: v.nullable(v.number()),
      Possession: v.nullable(v.number()),
      RedCards: v.nullable(v.number()),
      RoundId: v.nullable(v.pipe(v.number(), v.integer())),
      Score: v.nullable(v.number()),
      Season: v.pipe(v.number(), v.integer()),
      SeasonType: v.pipe(v.number(), v.integer()),
      Shots: v.nullable(v.number()),
      ShotsOnGoal: v.nullable(v.number()),
      StatId: v.pipe(v.number(), v.integer()),
      Tackles: v.nullable(v.number()),
      TacklesWon: v.nullable(v.number()),
      Team: v.nullable(v.string()),
      TeamId: v.nullable(v.pipe(v.number(), v.integer())),
      Touches: v.nullable(v.number()),
      Updated: v.nullable(v.string()),
      UpdatedUtc: v.nullable(v.string()),
      YellowCards: v.nullable(v.number()),
      YellowRedCards: v.nullable(v.number()),
    }),
  ),
  v.metadata({ ref: 'TeamGame' }),
)

export type TeamGame = v.InferOutput<typeof TeamGameSchema>

export const BoxScoreSchema = v.pipe(
  v.partial(
    v.object({
      AdditionalAssistantReferee1: RefereeSchema,
      AdditionalAssistantReferee2: RefereeSchema,
      AssistantReferee1: RefereeSchema,
      AssistantReferee2: RefereeSchema,
      AwayTeamCoach: CoachSchema,
      Bookings: v.array(BookingSchema),
      FourthReferee: RefereeSchema,
      Game: GameSchema,
      Goals: v.array(GoalSchema),
      HomeTeamCoach: CoachSchema,
      Lineups: v.array(LineupSchema),
      MainReferee: RefereeSchema,
      PenaltyShootouts: v.array(PenaltyShootoutSchema),
      PlayerGames: v.array(PlayerGameSchema),
      TeamGames: v.array(TeamGameSchema),
      VideoAssistantReferee: RefereeSchema,
    }),
  ),
  v.metadata({ ref: 'BoxScore' }),
)

export type BoxScore = v.InferOutput<typeof BoxScoreSchema>

export const PlayerSchema = v.pipe(
  v.partial(
    v.object({
      BirthCity: v.nullable(v.string()),
      BirthCountry: v.nullable(v.string()),
      BirthDate: v.nullable(v.string()),
      CommonName: v.nullable(v.string()),
      DraftKingsPosition: v.nullable(v.string()),
      FirstName: v.nullable(v.string()),
      Foot: v.nullable(v.string()),
      Gender: v.nullable(v.string()),
      Height: v.nullable(v.pipe(v.number(), v.integer())),
      InjuryBodyPart: v.nullable(v.string()),
      InjuryNotes: v.nullable(v.string()),
      InjuryStartDate: v.nullable(v.string()),
      InjuryStatus: v.nullable(v.string()),
      Jersey: v.nullable(v.pipe(v.number(), v.integer())),
      LastName: v.nullable(v.string()),
      Nationality: v.nullable(v.string()),
      PhotoUrl: v.nullable(v.string()),
      PlayerId: v.pipe(v.number(), v.integer()),
      Position: v.nullable(v.string()),
      PositionCategory: v.nullable(v.string()),
      RotoWirePlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      ShortName: v.nullable(v.string()),
      Updated: v.nullable(v.string()),
      UsaTodayHeadshotNoBackgroundUpdated: v.nullable(v.string()),
      UsaTodayHeadshotNoBackgroundUrl: v.nullable(v.string()),
      UsaTodayHeadshotUpdated: v.nullable(v.string()),
      UsaTodayHeadshotUrl: v.nullable(v.string()),
      UsaTodayPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
      Weight: v.nullable(v.pipe(v.number(), v.integer())),
    }),
  ),
  v.metadata({ ref: 'Player' }),
)

export type Player = v.InferOutput<typeof PlayerSchema>

export const TeamDetailSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      Address: v.nullable(v.string()),
      AreaId: v.nullable(v.pipe(v.number(), v.integer())),
      AreaName: v.nullable(v.string()),
      City: v.nullable(v.string()),
      ClubColor1: v.nullable(v.string()),
      ClubColor2: v.nullable(v.string()),
      ClubColor3: v.nullable(v.string()),
      Email: v.nullable(v.string()),
      Fax: v.nullable(v.string()),
      Founded: v.nullable(v.pipe(v.number(), v.integer())),
      FullName: v.nullable(v.string()),
      Gender: v.nullable(v.string()),
      GlobalTeamId: v.pipe(v.number(), v.integer()),
      Key: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Nickname1: v.nullable(v.string()),
      Nickname2: v.nullable(v.string()),
      Nickname3: v.nullable(v.string()),
      Phone: v.nullable(v.string()),
      Players: v.array(PlayerSchema),
      TeamId: v.pipe(v.number(), v.integer()),
      Type: v.nullable(v.string()),
      VenueId: v.nullable(v.pipe(v.number(), v.integer())),
      VenueName: v.nullable(v.string()),
      Website: v.nullable(v.string()),
      WikipediaLogoUrl: v.nullable(v.string()),
      WikipediaWordMarkUrl: v.nullable(v.string()),
      Zip: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'TeamDetail' }),
)

export type TeamDetail = v.InferOutput<typeof TeamDetailSchema>

export const CompetitionDetailSchema = v.pipe(
  v.partial(
    v.object({
      AreaId: v.pipe(v.number(), v.integer()),
      AreaName: v.nullable(v.string()),
      CompetitionId: v.pipe(v.number(), v.integer()),
      CurrentSeason: SeasonSchema,
      Format: v.nullable(v.string()),
      Games: v.array(GameSchema),
      Gender: v.nullable(v.string()),
      Key: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Seasons: v.array(SeasonSchema),
      Teams: v.array(TeamDetailSchema),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'CompetitionDetail' }),
)

export type CompetitionDetail = v.InferOutput<typeof CompetitionDetailSchema>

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
      CompetitionId: v.nullable(v.pipe(v.number(), v.integer())),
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

export const MembershipSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      EndDate: v.nullable(v.string()),
      Jersey: v.nullable(v.pipe(v.number(), v.integer())),
      MembershipId: v.pipe(v.number(), v.integer()),
      PlayerId: v.pipe(v.number(), v.integer()),
      PlayerName: v.nullable(v.string()),
      StartDate: v.nullable(v.string()),
      TeamArea: v.nullable(v.string()),
      TeamId: v.pipe(v.number(), v.integer()),
      TeamName: v.nullable(v.string()),
      Updated: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Membership' }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const TeamSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      Address: v.nullable(v.string()),
      AreaId: v.nullable(v.pipe(v.number(), v.integer())),
      AreaName: v.nullable(v.string()),
      City: v.nullable(v.string()),
      ClubColor1: v.nullable(v.string()),
      ClubColor2: v.nullable(v.string()),
      ClubColor3: v.nullable(v.string()),
      Email: v.nullable(v.string()),
      Fax: v.nullable(v.string()),
      Founded: v.nullable(v.pipe(v.number(), v.integer())),
      FullName: v.nullable(v.string()),
      Gender: v.nullable(v.string()),
      GlobalTeamId: v.pipe(v.number(), v.integer()),
      Key: v.nullable(v.string()),
      Name: v.nullable(v.string()),
      Nickname1: v.nullable(v.string()),
      Nickname2: v.nullable(v.string()),
      Nickname3: v.nullable(v.string()),
      Phone: v.nullable(v.string()),
      TeamId: v.pipe(v.number(), v.integer()),
      Type: v.nullable(v.string()),
      VenueId: v.nullable(v.pipe(v.number(), v.integer())),
      VenueName: v.nullable(v.string()),
      Website: v.nullable(v.string()),
      WikipediaLogoUrl: v.nullable(v.string()),
      WikipediaWordMarkUrl: v.nullable(v.string()),
      Zip: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const SeasonTeamSchema = v.pipe(
  v.partial(
    v.object({
      Active: v.boolean(),
      Gender: v.nullable(v.string()),
      SeasonId: v.pipe(v.number(), v.integer()),
      SeasonTeamId: v.pipe(v.number(), v.integer()),
      Team: TeamSchema,
      TeamId: v.pipe(v.number(), v.integer()),
      TeamName: v.nullable(v.string()),
      Type: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'SeasonTeam' }),
)

export type SeasonTeam = v.InferOutput<typeof SeasonTeamSchema>

export const VenueSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.nullable(v.string()),
      Capacity: v.nullable(v.pipe(v.number(), v.integer())),
      City: v.nullable(v.string()),
      Country: v.nullable(v.string()),
      GeoLat: v.nullable(v.number()),
      GeoLong: v.nullable(v.number()),
      Name: v.nullable(v.string()),
      Nickname1: v.nullable(v.string()),
      Nickname2: v.nullable(v.string()),
      Open: v.boolean(),
      Opened: v.nullable(v.pipe(v.number(), v.integer())),
      Surface: v.nullable(v.string()),
      VenueId: v.pipe(v.number(), v.integer()),
      Zip: v.nullable(v.string()),
    }),
  ),
  v.metadata({ ref: 'Venue' }),
)

export type Venue = v.InferOutput<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
