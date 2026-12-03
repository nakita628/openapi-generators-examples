import { Type, type Static } from 'typebox'

export const InningSchema = Type.Object(
  {
    AwayTeamRuns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    HomeTeamRuns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    InningID: Type.Optional(Type.Integer()),
    InningNumber: Type.Optional(Type.Integer()),
  },
  { ref: 'Inning' },
)

export type Inning = Static<typeof InningSchema>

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
    AwayTeamErrors: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamHits: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamID: Type.Optional(Type.Integer()),
    AwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamProbablePitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamRuns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    AwayTeamStartingPitcher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    AwayTeamStartingPitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Balls: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Channel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CurrentHitter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CurrentHitterID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    CurrentHittingTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    CurrentPitcher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CurrentPitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    CurrentPitchingTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTimeUTC: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DueUpHitterID1: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DueUpHitterID2: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DueUpHitterID3: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ForecastDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ForecastTempHigh: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ForecastTempLow: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ForecastWindChill: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ForecastWindDirection: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    ForecastWindSpeed: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    GameEndDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    GameID: Type.Optional(Type.Integer()),
    GlobalAwayTeamID: Type.Optional(Type.Integer()),
    GlobalGameID: Type.Optional(Type.Integer()),
    GlobalHomeTeamID: Type.Optional(Type.Integer()),
    HomeRotationNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeam: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamErrors: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamHits: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamID: Type.Optional(Type.Integer()),
    HomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamProbablePitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamRuns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamStartingPitcher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HomeTeamStartingPitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Inning: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    InningDescription: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InningHalf: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Innings: Type.Optional(Type.Array(InningSchema)),
    IsClosed: Type.Optional(Type.Boolean()),
    LastPlay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LosingPitcher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    LosingPitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    NeutralVenue: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Outs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OverPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    OverUnder: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PointSpread: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PointSpreadAwayTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PointSpreadHomeTeamMoneyLine: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RescheduledFromGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RescheduledGameID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RunnerOnFirst: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    RunnerOnSecond: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    RunnerOnThird: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    SavingPitcher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SavingPitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeasonType: Type.Optional(Type.Integer()),
    SeriesInfo: Type.Optional(SeriesSchema),
    StadiumID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Strikes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    UnderPayout: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    WinningPitcher: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    WinningPitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Game' },
)

export type Game = Static<typeof GameSchema>

export const PitchSchema = Type.Object(
  {
    Ball: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    BallsBeforePitch: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Foul: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    HitterID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Looking: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Outs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PitchID: Type.Optional(Type.Integer()),
    PitchNumberThisAtBat: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PlayID: Type.Optional(Type.Integer()),
    Strike: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    StrikesBeforePitch: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Swinging: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'Pitch' },
)

export type Pitch = Static<typeof PitchSchema>

export const PlaySchema = Type.Object(
  {
    AtBat: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    AwayTeamRuns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Balls: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Error: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Hit: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    HitterBatHand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HitterID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HitterName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HitterPosition: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    HitterTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    HomeTeamRuns: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    InningBatterNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    InningHalf: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    InningID: Type.Optional(Type.Integer()),
    InningNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    NumberOfOutsOnPlay: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Out: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Outs: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PitchNumberThisAtBat: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PitcherID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PitcherName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PitcherTeamID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    PitcherThrowHand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Pitches: Type.Optional(Type.Array(PitchSchema)),
    PlayID: Type.Optional(Type.Integer()),
    PlayNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Result: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Runner1ID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Runner2ID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Runner3ID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RunsBattedIn: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Sacrifice: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Strikeout: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    Strikes: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Walk: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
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
