import { Type, type Static } from 'typebox'

export const PlayoffAggregateScoreSchema = Type.Object(
  {
    Created: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamA_AggregateScore: Type.Optional(Type.Integer()),
    TeamA_Id: Type.Optional(Type.Integer()),
    TeamB_AggregateScore: Type.Optional(Type.Integer()),
    TeamB_Id: Type.Optional(Type.Integer()),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    WinningTeamId: Type.Optional(Type.Integer()),
  },
  { ref: 'PlayoffAggregateScore' },
)

export type PlayoffAggregateScore = Static<typeof PlayoffAggregateScoreSchema>

export const GameSchema = Type.Object(
  {
    Attendance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamCountryCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamFormation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamPointSpreadPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScoreExtraTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScorePenalty: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScorePeriod1: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScorePeriod2: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Clock: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ClockDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ClockExtra: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DrawMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameId: Type.Optional(Type.Integer()),
    GlobalAwayTeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalGameId: Type.Optional(Type.Integer()),
    GlobalHomeTeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamCountryCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamFormation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamPointSpreadPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScoreExtraTime: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScorePenalty: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScorePeriod1: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScorePeriod2: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsClosed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    OverPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OverUnder: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Period: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayoffAggregateScore: Type.Optional(PlayoffAggregateScoreSchema),
    PointSpread: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RoundId: Type.Optional(Type.Integer()),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UnderPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UpdatedUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    VenueId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    VenueType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Week: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Winner: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const PlayerSeasonSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlockedShots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    CornersWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Crosses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DefenderCleanSheets: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsMondogoal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Fouled: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Fouls: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoalkeeperCleanSheets: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperGoalsAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperSaves: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperSingleGoalAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperWins: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Goals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Interceptions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LastManTackle: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Minutes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Offsides: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OpponentScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OwnGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Passes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PassesCompleted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltiesConceded: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltiesWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickMisses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickSaves: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PositionCategory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RedCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RoundId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Shots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ShotsOnGoal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Started: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StatId: Type.Optional(Type.Integer()),
    Tackles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TacklesWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Touches: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UpdatedUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YellowCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    YellowRedCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'PlayerSeason' },
)

export type PlayerSeason = Static<typeof PlayerSeasonSchema>

export const StandingSchema = Type.Object(
  {
    Draws: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoalsAgainst: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoalsDifferential: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoalsScored: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Group: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Losses: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Order: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Points: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RoundId: Type.Optional(Type.Integer()),
    Scope: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    StandingId: Type.Optional(Type.Integer()),
    TeamId: Type.Optional(Type.Integer()),
    Wins: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Standing' },
)

export type Standing = Static<typeof StandingSchema>

export const TeamSeasonSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlockedShots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    CornersWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Crosses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DefenderCleanSheets: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsMondogoal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Fouled: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Fouls: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoalkeeperCleanSheets: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperGoalsAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperSaves: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperSingleGoalAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperWins: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Goals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Interceptions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LastManTackle: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Minutes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Offsides: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OpponentScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OwnGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Passes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PassesCompleted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltiesConceded: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltiesWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickMisses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickSaves: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Possession: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RedCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RoundId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    Shots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ShotsOnGoal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StatId: Type.Optional(Type.Integer()),
    Tackles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TacklesWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Touches: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UpdatedUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YellowCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    YellowRedCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'TeamSeason' },
)

export type TeamSeason = Static<typeof TeamSeasonSchema>

export const RoundSchema = Type.Object(
  {
    CurrentRound: Type.Optional(Type.Boolean()),
    CurrentWeek: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Games: Type.Optional(Type.Array(GameSchema)),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerSeasons: Type.Optional(Type.Array(PlayerSeasonSchema)),
    RoundId: Type.Optional(Type.Integer()),
    Season: Type.Optional(Type.Integer()),
    SeasonId: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    Standings: Type.Optional(Type.Array(StandingSchema)),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamSeasons: Type.Optional(Type.Array(TeamSeasonSchema)),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Round' },
)

export type Round = Static<typeof RoundSchema>

export const SeasonSchema = Type.Object(
  {
    CompetitionId: Type.Optional(Type.Integer()),
    CompetitionName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CurrentSeason: Type.Optional(Type.Boolean()),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Rounds: Type.Optional(Type.Array(RoundSchema)),
    Season: Type.Optional(Type.Integer()),
    SeasonId: Type.Optional(Type.Integer()),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Season' },
)

export type Season = Static<typeof SeasonSchema>

export const CompetitionSchema = Type.Object(
  {
    AreaId: Type.Optional(Type.Integer()),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CompetitionId: Type.Optional(Type.Integer()),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Seasons: Type.Optional(Type.Array(SeasonSchema)),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Competition' },
)

export type Competition = Static<typeof CompetitionSchema>

export const AreaSchema = Type.Object(
  {
    AreaId: Type.Optional(Type.Integer()),
    Competitions: Type.Optional(Type.Array(CompetitionSchema)),
    CountryCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Area' },
)

export type Area = Static<typeof AreaSchema>

export const BookingSchema = Type.Object(
  {
    BookingId: Type.Optional(Type.Integer()),
    GameId: Type.Optional(Type.Integer()),
    GameMinute: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameMinuteExtra: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Booking' },
)

export type Booking = Static<typeof BookingSchema>

export const RefereeSchema = Type.Object(
  {
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nationality: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RefereeId: Type.Optional(Type.Integer()),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Referee' },
)

export type Referee = Static<typeof RefereeSchema>

export const CoachSchema = Type.Object(
  {
    CoachId: Type.Optional(Type.Integer()),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nationality: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Coach' },
)

export type Coach = Static<typeof CoachSchema>

export const GoalSchema = Type.Object(
  {
    AssistedByPlayerId1: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AssistedByPlayerId2: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AssistedByPlayerName1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AssistedByPlayerName2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameId: Type.Optional(Type.Integer()),
    GameMinute: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameMinuteExtra: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoalId: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Goal' },
)

export type Goal = Static<typeof GoalSchema>

export const LineupSchema = Type.Object(
  {
    GameId: Type.Optional(Type.Integer()),
    GameMinute: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameMinuteExtra: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    LineupId: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PitchPositionHorizontal: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PitchPositionVertical: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerId: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ReplacedPlayerId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ReplacedPlayerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Lineup' },
)

export type Lineup = Static<typeof LineupSchema>

export const PenaltyShootoutSchema = Type.Object(
  {
    GameId: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Order: Type.Optional(Type.Integer()),
    PenaltyShootoutId: Type.Optional(Type.Integer()),
    PlayerId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PenaltyShootout' },
)

export type PenaltyShootout = Static<typeof PenaltyShootoutSchema>

export const PlayerGameSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlockedShots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Captain: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    CornersWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Crosses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DefenderCleanSheets: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DraftKingsPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FanDuelPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FanDuelSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsMondogoal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Fouled: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Fouls: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GameId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalGameId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalOpponentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoalkeeperCleanSheets: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperGoalsAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperSaves: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperSingleGoalAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperWins: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Goals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    HomeOrAway: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryBodyPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Interceptions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    IsGameOver: Type.Optional(Type.Boolean()),
    Jersey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    LastManTackle: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Minutes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    MondogoalPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    MondogoalSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Offsides: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Opponent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpponentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OpponentScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OwnGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Passes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PassesCompleted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltiesConceded: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltiesWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickMisses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickSaves: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PlayerId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PositionCategory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RedCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RoundId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Shots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ShotsOnGoal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Started: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    StatId: Type.Optional(Type.Integer()),
    Suspension: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SuspensionReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Tackles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TacklesWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Touches: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UpdatedUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YahooPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YahooSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    YellowCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    YellowRedCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'PlayerGame' },
)

export type PlayerGame = Static<typeof PlayerGameSchema>

export const TeamGameSchema = Type.Object(
  {
    Assists: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    BlockedShots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    CornersWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Crosses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DefenderCleanSheets: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsFanDuel: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsMondogoal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsYahoo: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Fouled: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Fouls: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GameId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Games: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalGameId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalOpponentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GlobalTeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GoalkeeperCleanSheets: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperGoalsAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperSaves: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperSingleGoalAgainst: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GoalkeeperWins: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Goals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    HomeOrAway: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Interceptions: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    IsGameOver: Type.Optional(Type.Boolean()),
    LastManTackle: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Minutes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Offsides: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Opponent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpponentId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OpponentScore: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    OwnGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Passes: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PassesCompleted: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltiesConceded: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltiesWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickGoals: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickMisses: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PenaltyKickSaves: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Possession: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RedCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RoundId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Score: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    Shots: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    ShotsOnGoal: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StatId: Type.Optional(Type.Integer()),
    Tackles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    TacklesWon: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Touches: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UpdatedUtc: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    YellowCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    YellowRedCards: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'TeamGame' },
)

export type TeamGame = Static<typeof TeamGameSchema>

export const BoxScoreSchema = Type.Object(
  {
    AdditionalAssistantReferee1: Type.Optional(RefereeSchema),
    AdditionalAssistantReferee2: Type.Optional(RefereeSchema),
    AssistantReferee1: Type.Optional(RefereeSchema),
    AssistantReferee2: Type.Optional(RefereeSchema),
    AwayTeamCoach: Type.Optional(CoachSchema),
    Bookings: Type.Optional(Type.Array(BookingSchema)),
    FourthReferee: Type.Optional(RefereeSchema),
    Game: Type.Optional(GameSchema),
    Goals: Type.Optional(Type.Array(GoalSchema)),
    HomeTeamCoach: Type.Optional(CoachSchema),
    Lineups: Type.Optional(Type.Array(LineupSchema)),
    MainReferee: Type.Optional(RefereeSchema),
    PenaltyShootouts: Type.Optional(Type.Array(PenaltyShootoutSchema)),
    PlayerGames: Type.Optional(Type.Array(PlayerGameSchema)),
    TeamGames: Type.Optional(Type.Array(TeamGameSchema)),
    VideoAssistantReferee: Type.Optional(RefereeSchema),
  },
  { ref: 'BoxScore' },
)

export type BoxScore = Static<typeof BoxScoreSchema>

export const PlayerSchema = Type.Object(
  {
    BirthCity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthCountry: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CommonName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Foot: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    InjuryBodyPart: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryNotes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InjuryStatus: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Jersey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nationality: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PhotoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerId: Type.Optional(Type.Integer()),
    Position: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PositionCategory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RotoWirePlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ShortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsaTodayHeadshotNoBackgroundUpdated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsaTodayHeadshotNoBackgroundUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsaTodayHeadshotUpdated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsaTodayHeadshotUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    UsaTodayPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Player' },
)

export type Player = Static<typeof PlayerSchema>

export const TeamDetailSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    Address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AreaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    City: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ClubColor1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ClubColor2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ClubColor3: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Fax: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Founded: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GlobalTeamId: Type.Optional(Type.Integer()),
    Key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname3: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Players: Type.Optional(Type.Array(PlayerSchema)),
    TeamId: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    VenueId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    VenueName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    WikipediaLogoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    WikipediaWordMarkUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TeamDetail' },
)

export type TeamDetail = Static<typeof TeamDetailSchema>

export const CompetitionDetailSchema = Type.Object(
  {
    AreaId: Type.Optional(Type.Integer()),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CompetitionId: Type.Optional(Type.Integer()),
    CurrentSeason: Type.Optional(SeasonSchema),
    Format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Games: Type.Optional(Type.Array(GameSchema)),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Seasons: Type.Optional(Type.Array(SeasonSchema)),
    Teams: Type.Optional(Type.Array(TeamDetailSchema)),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'CompetitionDetail' },
)

export type CompetitionDetail = Static<typeof CompetitionDetailSchema>

export const DfsSlateGameSchema = Type.Object(
  {
    Game: Type.Optional(GameSchema),
    GameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OperatorGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RemovedByOperator: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SlateGameID: Type.Optional(Type.Integer()),
    SlateID: Type.Optional(Type.Integer()),
  },
  { ref: 'DfsSlateGame' },
)

export type DfsSlateGame = Static<typeof DfsSlateGameSchema>

export const DfsSlatePlayerSchema = Type.Object(
  {
    OperatorPlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorPlayerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorRosterSlots: Type.Optional(Type.Array(Type.Union([Type.String(), Type.Null()]))),
    OperatorSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OperatorSlatePlayerID: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayerGameProjectionStatID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RemovedByOperator: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SlateGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SlateID: Type.Optional(Type.Integer()),
    SlatePlayerID: Type.Optional(Type.Integer()),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'DfsSlatePlayer' },
)

export type DfsSlatePlayer = Static<typeof DfsSlatePlayerSchema>

export const DfsSlateSchema = Type.Object(
  {
    CompetitionId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DfsSlateGames: Type.Optional(Type.Array(DfsSlateGameSchema)),
    DfsSlatePlayers: Type.Optional(Type.Array(DfsSlatePlayerSchema)),
    IsMultiDaySlate: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    NumberOfGames: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Operator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorDay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorGameType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OperatorSlateID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OperatorStartTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RemovedByOperator: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SalaryCap: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SlateID: Type.Optional(Type.Integer()),
    SlateRosterSlots: Type.Optional(Type.Array(Type.Union([Type.String(), Type.Null()]))),
  },
  { ref: 'DfsSlate' },
)

export type DfsSlate = Static<typeof DfsSlateSchema>

export const MembershipSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    EndDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Jersey: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    MembershipId: Type.Optional(Type.Integer()),
    PlayerId: Type.Optional(Type.Integer()),
    PlayerName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    StartDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamArea: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    TeamName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Membership' },
)

export type Membership = Static<typeof MembershipSchema>

export const TeamSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    Address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AreaId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AreaName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    City: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ClubColor1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ClubColor2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ClubColor3: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Fax: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Founded: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    FullName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GlobalTeamId: Type.Optional(Type.Integer()),
    Key: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname3: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Phone: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamId: Type.Optional(Type.Integer()),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    VenueId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    VenueName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Website: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    WikipediaLogoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    WikipediaWordMarkUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const SeasonTeamSchema = Type.Object(
  {
    Active: Type.Optional(Type.Boolean()),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SeasonId: Type.Optional(Type.Integer()),
    SeasonTeamId: Type.Optional(Type.Integer()),
    Team: Type.Optional(TeamSchema),
    TeamId: Type.Optional(Type.Integer()),
    TeamName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SeasonTeam' },
)

export type SeasonTeam = Static<typeof SeasonTeamSchema>

export const VenueSchema = Type.Object(
  {
    Address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Capacity: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    City: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Country: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GeoLat: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    GeoLong: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname1: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Nickname2: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Open: Type.Optional(Type.Boolean()),
    Opened: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Surface: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    VenueId: Type.Optional(Type.Integer()),
    Zip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Venue' },
)

export type Venue = Static<typeof VenueSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
