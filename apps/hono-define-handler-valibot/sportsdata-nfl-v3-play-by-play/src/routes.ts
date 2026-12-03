import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PlayStatSchema = v.partial(
  v.object({
    AssistedTackles: v.nullable(v.pipe(v.number(), v.integer())),
    BlockedKickReturnTouchdowns: v.nullable(v.pipe(v.number(), v.integer())),
    BlockedKickReturnYards: v.nullable(v.pipe(v.number(), v.integer())),
    BlockedKickReturns: v.nullable(v.pipe(v.number(), v.integer())),
    BlockedKicks: v.nullable(v.pipe(v.number(), v.integer())),
    Created: v.nullable(v.string()),
    Direction: v.nullable(v.string()),
    ExtraPointsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    ExtraPointsHadBlocked: v.nullable(v.pipe(v.number(), v.integer())),
    ExtraPointsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalReturnTouchdowns: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalReturnYards: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalReturns: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsAttempted: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsHadBlocked: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsMade: v.nullable(v.pipe(v.number(), v.integer())),
    FieldGoalsYards: v.nullable(v.pipe(v.number(), v.integer())),
    FumbleReturnTouchdowns: v.nullable(v.pipe(v.number(), v.integer())),
    FumbleReturnYards: v.nullable(v.pipe(v.number(), v.integer())),
    Fumbles: v.nullable(v.pipe(v.number(), v.integer())),
    FumblesForced: v.nullable(v.pipe(v.number(), v.integer())),
    FumblesLost: v.nullable(v.pipe(v.number(), v.integer())),
    FumblesRecovered: v.nullable(v.pipe(v.number(), v.integer())),
    HomeOrAway: v.nullable(v.string()),
    InterceptionReturnTouchdowns: v.nullable(v.pipe(v.number(), v.integer())),
    InterceptionReturnYards: v.nullable(v.pipe(v.number(), v.integer())),
    Interceptions: v.nullable(v.pipe(v.number(), v.integer())),
    KickReturnTouchdowns: v.nullable(v.pipe(v.number(), v.integer())),
    KickReturnYards: v.nullable(v.pipe(v.number(), v.integer())),
    KickReturns: v.nullable(v.pipe(v.number(), v.integer())),
    KickoffTouchbacks: v.nullable(v.pipe(v.number(), v.integer())),
    KickoffYards: v.nullable(v.pipe(v.number(), v.integer())),
    Kickoffs: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    Opponent: v.nullable(v.string()),
    PassesDefended: v.nullable(v.pipe(v.number(), v.integer())),
    PassingAttempts: v.nullable(v.pipe(v.number(), v.integer())),
    PassingCompletions: v.nullable(v.pipe(v.number(), v.integer())),
    PassingInterceptions: v.nullable(v.pipe(v.number(), v.integer())),
    PassingSackYards: v.nullable(v.pipe(v.number(), v.integer())),
    PassingSacks: v.nullable(v.pipe(v.number(), v.integer())),
    PassingTouchdowns: v.nullable(v.pipe(v.number(), v.integer())),
    PassingYards: v.nullable(v.pipe(v.number(), v.integer())),
    Penalties: v.nullable(v.pipe(v.number(), v.integer())),
    PenaltyYards: v.nullable(v.pipe(v.number(), v.integer())),
    PlayID: v.pipe(v.number(), v.integer()),
    PlayStatID: v.pipe(v.number(), v.integer()),
    PlayerID: v.pipe(v.number(), v.integer()),
    PuntReturnTouchdowns: v.nullable(v.pipe(v.number(), v.integer())),
    PuntReturnYards: v.nullable(v.pipe(v.number(), v.integer())),
    PuntReturns: v.nullable(v.pipe(v.number(), v.integer())),
    PuntTouchbacks: v.nullable(v.pipe(v.number(), v.integer())),
    PuntYards: v.nullable(v.pipe(v.number(), v.integer())),
    Punts: v.nullable(v.pipe(v.number(), v.integer())),
    PuntsHadBlocked: v.nullable(v.pipe(v.number(), v.integer())),
    ReceivingTargets: v.nullable(v.pipe(v.number(), v.integer())),
    ReceivingTouchdowns: v.nullable(v.pipe(v.number(), v.integer())),
    ReceivingYards: v.nullable(v.pipe(v.number(), v.integer())),
    Receptions: v.nullable(v.pipe(v.number(), v.integer())),
    RushingAttempts: v.nullable(v.pipe(v.number(), v.integer())),
    RushingTouchdowns: v.nullable(v.pipe(v.number(), v.integer())),
    RushingYards: v.nullable(v.pipe(v.number(), v.integer())),
    SackYards: v.nullable(v.number()),
    Sacks: v.nullable(v.number()),
    Safeties: v.nullable(v.pipe(v.number(), v.integer())),
    Sequence: v.pipe(v.number(), v.integer()),
    SoloTackles: v.nullable(v.pipe(v.number(), v.integer())),
    TacklesForLoss: v.nullable(v.pipe(v.number(), v.integer())),
    Team: v.nullable(v.string()),
    TwoPointConversionAttempts: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointConversionPasses: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointConversionReceptions: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointConversionReturns: v.nullable(v.pipe(v.number(), v.integer())),
    TwoPointConversionRuns: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
  }),
)

export type PlayStat = v.InferOutput<typeof PlayStatSchema>

export const ScoringPlaySchema = v.partial(
  v.object({
    AwayScore: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeam: v.nullable(v.string()),
    Date: v.nullable(v.string()),
    GameKey: v.nullable(v.string()),
    HomeScore: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeam: v.nullable(v.string()),
    PlayDescription: v.nullable(v.string()),
    Quarter: v.nullable(v.string()),
    ScoreID: v.pipe(v.number(), v.integer()),
    ScoringPlayID: v.pipe(v.number(), v.integer()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    Sequence: v.nullable(v.pipe(v.number(), v.integer())),
    Team: v.nullable(v.string()),
    TimeRemaining: v.nullable(v.string()),
    Week: v.pipe(v.number(), v.integer()),
  }),
)

export type ScoringPlay = v.InferOutput<typeof ScoringPlaySchema>

export const PlaySchema = v.partial(
  v.object({
    Created: v.nullable(v.string()),
    Description: v.nullable(v.string()),
    Distance: v.nullable(v.pipe(v.number(), v.integer())),
    Down: v.nullable(v.pipe(v.number(), v.integer())),
    IsScoringPlay: v.nullable(v.boolean()),
    Opponent: v.nullable(v.string()),
    PlayID: v.pipe(v.number(), v.integer()),
    PlayStats: v.array(PlayStatSchema),
    PlayTime: v.nullable(v.string()),
    QuarterID: v.pipe(v.number(), v.integer()),
    QuarterName: v.nullable(v.string()),
    ScoringPlay: ScoringPlaySchema,
    Sequence: v.nullable(v.pipe(v.number(), v.integer())),
    Team: v.nullable(v.string()),
    TimeRemainingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
    TimeRemainingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    Type: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
    YardLine: v.nullable(v.pipe(v.number(), v.integer())),
    YardLineTerritory: v.nullable(v.string()),
    YardsGained: v.nullable(v.pipe(v.number(), v.integer())),
    YardsToEndZone: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Play = v.InferOutput<typeof PlaySchema>

export const QuarterSchema = v.partial(
  v.object({
    AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    Created: v.nullable(v.string()),
    Description: v.nullable(v.string()),
    HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    Number: v.pipe(v.number(), v.integer()),
    QuarterID: v.pipe(v.number(), v.integer()),
    ScoreID: v.pipe(v.number(), v.integer()),
    Updated: v.nullable(v.string()),
  }),
)

export type Quarter = v.InferOutput<typeof QuarterSchema>

export const StadiumSchema = v.partial(
  v.object({
    Capacity: v.nullable(v.pipe(v.number(), v.integer())),
    City: v.nullable(v.string()),
    Country: v.nullable(v.string()),
    GeoLat: v.nullable(v.number()),
    GeoLong: v.nullable(v.number()),
    Name: v.nullable(v.string()),
    PlayingSurface: v.nullable(v.string()),
    StadiumID: v.pipe(v.number(), v.integer()),
    State: v.nullable(v.string()),
    Type: v.nullable(v.string()),
  }),
)

export type Stadium = v.InferOutput<typeof StadiumSchema>

export const ScoreSchema = v.partial(
  v.object({
    Attendance: v.pipe(v.number(), v.integer()),
    AwayRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    AwayScore: v.nullable(v.pipe(v.number(), v.integer())),
    AwayScoreOvertime: v.nullable(v.pipe(v.number(), v.integer())),
    AwayScoreQuarter1: v.nullable(v.pipe(v.number(), v.integer())),
    AwayScoreQuarter2: v.nullable(v.pipe(v.number(), v.integer())),
    AwayScoreQuarter3: v.nullable(v.pipe(v.number(), v.integer())),
    AwayScoreQuarter4: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeam: v.nullable(v.string()),
    AwayTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTimeouts: v.nullable(v.pipe(v.number(), v.integer())),
    Canceled: v.nullable(v.boolean()),
    Channel: v.nullable(v.string()),
    Closed: v.nullable(v.boolean()),
    Date: v.nullable(v.string()),
    DateTime: v.nullable(v.string()),
    DateTimeUTC: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    Distance: v.nullable(v.string()),
    Down: v.nullable(v.pipe(v.number(), v.integer())),
    DownAndDistance: v.nullable(v.string()),
    ForecastDescription: v.nullable(v.string()),
    ForecastTempHigh: v.nullable(v.pipe(v.number(), v.integer())),
    ForecastTempLow: v.nullable(v.pipe(v.number(), v.integer())),
    ForecastWindChill: v.nullable(v.pipe(v.number(), v.integer())),
    ForecastWindSpeed: v.nullable(v.pipe(v.number(), v.integer())),
    GameEndDateTime: v.nullable(v.string()),
    GameKey: v.nullable(v.string()),
    GeoLat: v.nullable(v.number()),
    GeoLong: v.nullable(v.number()),
    GlobalAwayTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalGameID: v.nullable(v.pipe(v.number(), v.integer())),
    GlobalHomeTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Has1stQuarterStarted: v.boolean(),
    Has2ndQuarterStarted: v.boolean(),
    Has3rdQuarterStarted: v.boolean(),
    Has4thQuarterStarted: v.boolean(),
    HasStarted: v.boolean(),
    HomeRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    HomeScore: v.nullable(v.pipe(v.number(), v.integer())),
    HomeScoreOvertime: v.nullable(v.pipe(v.number(), v.integer())),
    HomeScoreQuarter1: v.nullable(v.pipe(v.number(), v.integer())),
    HomeScoreQuarter2: v.nullable(v.pipe(v.number(), v.integer())),
    HomeScoreQuarter3: v.nullable(v.pipe(v.number(), v.integer())),
    HomeScoreQuarter4: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeam: v.nullable(v.string()),
    HomeTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTimeouts: v.nullable(v.pipe(v.number(), v.integer())),
    IsInProgress: v.boolean(),
    IsOver: v.boolean(),
    IsOvertime: v.boolean(),
    LastPlay: v.nullable(v.string()),
    LastUpdated: v.nullable(v.string()),
    NeutralVenue: v.nullable(v.boolean()),
    OverPayout: v.nullable(v.pipe(v.number(), v.integer())),
    OverUnder: v.nullable(v.number()),
    PointSpread: v.nullable(v.number()),
    PointSpreadAwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    PointSpreadHomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    Possession: v.nullable(v.string()),
    Quarter: v.nullable(v.string()),
    QuarterDescription: v.nullable(v.string()),
    RedZone: v.nullable(v.string()),
    RefereeID: v.nullable(v.pipe(v.number(), v.integer())),
    ScoreID: v.pipe(v.number(), v.integer()),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    StadiumDetails: StadiumSchema,
    StadiumID: v.nullable(v.pipe(v.number(), v.integer())),
    Status: v.nullable(v.string()),
    TimeRemaining: v.nullable(v.string()),
    UnderPayout: v.nullable(v.pipe(v.number(), v.integer())),
    Week: v.pipe(v.number(), v.integer()),
    YardLine: v.nullable(v.pipe(v.number(), v.integer())),
    YardLineTerritory: v.nullable(v.string()),
  }),
)

export type Score = v.InferOutput<typeof ScoreSchema>

export const PlayByPlaySchema = v.partial(
  v.object({ Plays: v.array(PlaySchema), Quarters: v.array(QuarterSchema), Score: ScoreSchema }),
)

export type PlayByPlay = v.InferOutput<typeof PlayByPlaySchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatPlayByPlaySeasonWeekHometeamHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    week: v.string(),
    hometeam: v.string(),
  }),
  response: PlayByPlaySchema,
})

export const getFormatPlayByPlayDeltaSeasonWeekMinutesHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    season: v.string(),
    week: v.string(),
    minutes: v.string(),
  }),
  response: v.array(PlayByPlaySchema),
})

export const getFormatSimulatedPlayByPlayNumberofplaysHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    numberofplays: v.string(),
  }),
  response: v.array(PlayByPlaySchema),
})
