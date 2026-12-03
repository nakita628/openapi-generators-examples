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
