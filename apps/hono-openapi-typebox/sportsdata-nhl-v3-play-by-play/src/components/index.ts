import { Type, type Static } from 'typebox'

export const PenaltySchema = Type.Object(
  {
    BenchPenaltyServedByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DrawnByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DrawnByTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsBenchPenalty: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    PenalizedPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PenalizedTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PenaltyID: Type.Optional(Type.Integer()),
    PenaltyMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PeriodID: Type.Optional(Type.Integer()),
    Sequence: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Penalty' },
)

export type Penalty = Static<typeof PenaltySchema>

export const ScoringPlaySchema = Type.Object(
  {
    AllowedByTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AssistedByPlayerID1: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AssistedByPlayerID2: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    EmptyNet: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    HomeTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PeriodID: Type.Optional(Type.Integer()),
    PowerPlay: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    ScoredByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ScoredByTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ScoringPlayID: Type.Optional(Type.Integer()),
    Sequence: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ShortHanded: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ScoringPlay' },
)

export type ScoringPlay = Static<typeof ScoringPlaySchema>

export const PeriodSchema = Type.Object(
  {
    AwayScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    HomeScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Penalties: Type.Optional(Type.Array(PenaltySchema)),
    PeriodID: Type.Optional(Type.Integer()),
    ScoringPlays: Type.Optional(Type.Array(ScoringPlaySchema)),
  },
  { ref: 'Period' },
)

export type Period = Static<typeof PeriodSchema>

export const SeriesSchema = Type.Object(
  {
    AwayTeamWins: Type.Optional(Type.Integer()),
    GameNumber: Type.Optional(Type.Integer()),
    HomeTeamWins: Type.Optional(Type.Integer()),
    MaxLength: Type.Optional(Type.Integer()),
  },
  { ref: 'Series' },
)

export type Series = Static<typeof SeriesSchema>

export const GameSchema = Type.Object(
  {
    Attendance: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamID: Type.Optional(Type.Integer()),
    AwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Channel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTimeUTC: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameEndDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    GlobalAwayTeamID: Type.Optional(Type.Integer()),
    GlobalGameID: Type.Optional(Type.Integer()),
    GlobalHomeTeamID: Type.Optional(Type.Integer()),
    HomeRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamID: Type.Optional(Type.Integer()),
    HomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    IsClosed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    LastPlay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    NeutralVenue: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    OverPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OverUnder: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Period: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Periods: Type.Optional(Type.Array(PeriodSchema)),
    PointSpread: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PointSpreadAwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PointSpreadHomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    SeriesInfo: Type.Optional(SeriesSchema),
    StadiumID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TimeRemainingMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    TimeRemainingSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    UnderPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const PlaySchema = Type.Object(
  {
    AwayTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Category: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ClockMinutes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ClockSeconds: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Created: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FirstAssistedByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamScore: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Opponent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    OpponentID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OpposingPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PeriodID: Type.Optional(Type.Integer()),
    PeriodName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PlayID: Type.Optional(Type.Integer()),
    PlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PowerPlayTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PowerPlayTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    SecondAssistedByPlayerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Sequence: Type.Optional(Type.Integer()),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    TeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Play' },
)

export type Play = Static<typeof PlaySchema>

export const PlayByPlaySchema = Type.Object(
  { Game: Type.Optional(GameSchema), Plays: Type.Optional(Type.Array(PlaySchema)) },
  { ref: 'PlayByPlay' },
)

export type PlayByPlay = Static<typeof PlayByPlaySchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
