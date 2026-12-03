import * as v from 'valibot'

export const InningSchema = v.pipe(
  v.partial(
    v.object({
      AwayTeamRuns: v.nullable(v.pipe(v.number(), v.integer())),
      GameID: v.pipe(v.number(), v.integer()),
      HomeTeamRuns: v.nullable(v.pipe(v.number(), v.integer())),
      InningID: v.pipe(v.number(), v.integer()),
      InningNumber: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Inning' }),
)

export type Inning = v.InferOutput<typeof InningSchema>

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
  ),
  v.metadata({ ref: 'Game' }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const PitchSchema = v.pipe(
  v.partial(
    v.object({
      Ball: v.nullable(v.boolean()),
      BallsBeforePitch: v.nullable(v.pipe(v.number(), v.integer())),
      Foul: v.nullable(v.boolean()),
      HitterID: v.nullable(v.pipe(v.number(), v.integer())),
      Looking: v.nullable(v.boolean()),
      Outs: v.nullable(v.pipe(v.number(), v.integer())),
      PitchID: v.pipe(v.number(), v.integer()),
      PitchNumberThisAtBat: v.nullable(v.pipe(v.number(), v.integer())),
      PitcherID: v.nullable(v.pipe(v.number(), v.integer())),
      PlayID: v.pipe(v.number(), v.integer()),
      Strike: v.nullable(v.boolean()),
      StrikesBeforePitch: v.nullable(v.pipe(v.number(), v.integer())),
      Swinging: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'Pitch' }),
)

export type Pitch = v.InferOutput<typeof PitchSchema>

export const PlaySchema = v.pipe(
  v.partial(
    v.object({
      AtBat: v.nullable(v.boolean()),
      AwayTeamRuns: v.nullable(v.pipe(v.number(), v.integer())),
      Balls: v.nullable(v.pipe(v.number(), v.integer())),
      Description: v.nullable(v.string()),
      Error: v.nullable(v.boolean()),
      Hit: v.nullable(v.boolean()),
      HitterBatHand: v.nullable(v.string()),
      HitterID: v.nullable(v.pipe(v.number(), v.integer())),
      HitterName: v.nullable(v.string()),
      HitterPosition: v.nullable(v.string()),
      HitterTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      HomeTeamRuns: v.nullable(v.pipe(v.number(), v.integer())),
      InningBatterNumber: v.nullable(v.pipe(v.number(), v.integer())),
      InningHalf: v.nullable(v.string()),
      InningID: v.pipe(v.number(), v.integer()),
      InningNumber: v.nullable(v.pipe(v.number(), v.integer())),
      NumberOfOutsOnPlay: v.nullable(v.pipe(v.number(), v.integer())),
      Out: v.nullable(v.boolean()),
      Outs: v.nullable(v.pipe(v.number(), v.integer())),
      PitchNumberThisAtBat: v.nullable(v.pipe(v.number(), v.integer())),
      PitcherID: v.nullable(v.pipe(v.number(), v.integer())),
      PitcherName: v.nullable(v.string()),
      PitcherTeamID: v.nullable(v.pipe(v.number(), v.integer())),
      PitcherThrowHand: v.nullable(v.string()),
      Pitches: v.array(PitchSchema),
      PlayID: v.pipe(v.number(), v.integer()),
      PlayNumber: v.nullable(v.pipe(v.number(), v.integer())),
      Result: v.nullable(v.string()),
      Runner1ID: v.nullable(v.pipe(v.number(), v.integer())),
      Runner2ID: v.nullable(v.pipe(v.number(), v.integer())),
      Runner3ID: v.nullable(v.pipe(v.number(), v.integer())),
      RunsBattedIn: v.nullable(v.pipe(v.number(), v.integer())),
      Sacrifice: v.nullable(v.boolean()),
      Strikeout: v.nullable(v.boolean()),
      Strikes: v.nullable(v.pipe(v.number(), v.integer())),
      Updated: v.nullable(v.string()),
      Walk: v.nullable(v.boolean()),
    }),
  ),
  v.metadata({ ref: 'Play' }),
)

export type Play = v.InferOutput<typeof PlaySchema>

export const PlayByPlaySchema = v.pipe(
  v.partial(v.object({ Game: GameSchema, Plays: v.array(PlaySchema) })),
  v.metadata({ ref: 'PlayByPlay' }),
)

export type PlayByPlay = v.InferOutput<typeof PlayByPlaySchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
