import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const QuarterSchema = v.partial(
  v.object({
    AwayScore: v.nullable(v.pipe(v.number(), v.integer())),
    GameID: v.pipe(v.number(), v.integer()),
    HomeScore: v.nullable(v.pipe(v.number(), v.integer())),
    Name: v.nullable(v.string()),
    Number: v.pipe(v.number(), v.integer()),
    QuarterID: v.pipe(v.number(), v.integer()),
  }),
)

export type Quarter = v.InferOutput<typeof QuarterSchema>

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
    AlternateID: v.nullable(v.pipe(v.number(), v.integer())),
    Attendance: v.nullable(v.pipe(v.number(), v.integer())),
    AwayRotationNumber: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeam: v.nullable(v.string()),
    AwayTeamID: v.pipe(v.number(), v.integer()),
    AwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    Channel: v.nullable(v.string()),
    CrewChiefID: v.nullable(v.pipe(v.number(), v.integer())),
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
    IsClosed: v.boolean(),
    LastPlay: v.nullable(v.string()),
    NeutralVenue: v.nullable(v.boolean()),
    OverPayout: v.nullable(v.pipe(v.number(), v.integer())),
    OverUnder: v.nullable(v.number()),
    PointSpread: v.nullable(v.number()),
    PointSpreadAwayTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    PointSpreadHomeTeamMoneyLine: v.nullable(v.pipe(v.number(), v.integer())),
    Quarter: v.nullable(v.string()),
    Quarters: v.array(QuarterSchema),
    RefereeID: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.pipe(v.number(), v.integer()),
    SeasonType: v.pipe(v.number(), v.integer()),
    SeriesInfo: SeriesSchema,
    StadiumID: v.nullable(v.pipe(v.number(), v.integer())),
    Status: v.nullable(v.string()),
    TimeRemainingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
    TimeRemainingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    UmpireID: v.nullable(v.pipe(v.number(), v.integer())),
    UnderPayout: v.nullable(v.pipe(v.number(), v.integer())),
    Updated: v.nullable(v.string()),
  }),
)

export type Game = v.InferOutput<typeof GameSchema>

export const PlaySchema = v.partial(
  v.object({
    AssistedByPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    AwayPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    AwayTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    BaselineOffsetPercentage: v.nullable(v.number()),
    BlockedByPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Category: v.nullable(v.string()),
    Coordinates: v.nullable(v.string()),
    Created: v.nullable(v.string()),
    Description: v.nullable(v.string()),
    FastBreak: v.nullable(v.boolean()),
    HomePlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    HomeTeamScore: v.nullable(v.pipe(v.number(), v.integer())),
    Opponent: v.nullable(v.string()),
    OpponentID: v.nullable(v.pipe(v.number(), v.integer())),
    PlayID: v.pipe(v.number(), v.integer()),
    PlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Points: v.nullable(v.pipe(v.number(), v.integer())),
    PotentialPoints: v.nullable(v.pipe(v.number(), v.integer())),
    QuarterID: v.pipe(v.number(), v.integer()),
    QuarterName: v.nullable(v.string()),
    ReceivingPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    ReceivingTeam: v.nullable(v.string()),
    ReceivingTeamID: v.nullable(v.pipe(v.number(), v.integer())),
    Sequence: v.pipe(v.number(), v.integer()),
    ShotMade: v.nullable(v.boolean()),
    SideOfBasket: v.nullable(v.string()),
    SidelineOffsetPercentage: v.nullable(v.number()),
    StolenByPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    SubstituteInPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    SubstituteOutPlayerID: v.nullable(v.pipe(v.number(), v.integer())),
    Team: v.nullable(v.string()),
    TeamID: v.nullable(v.pipe(v.number(), v.integer())),
    TimeRemainingMinutes: v.nullable(v.pipe(v.number(), v.integer())),
    TimeRemainingSeconds: v.nullable(v.pipe(v.number(), v.integer())),
    Type: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
  }),
)

export type Play = v.InferOutput<typeof PlaySchema>

export const PlayByPlaySchema = v.partial(
  v.object({ Game: GameSchema, Plays: v.array(PlaySchema), Quarters: v.array(QuarterSchema) }),
)

export type PlayByPlay = v.InferOutput<typeof PlayByPlaySchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatPlayByPlayGameidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['XML', 'JSON']), 'XML'), gameid: v.string() }),
  response: PlayByPlaySchema,
})

export const getFormatPlayByPlayDeltaDateMinutesHandler = defineHandler({
  param: v.object({
    format: v.optional(v.picklist(['XML', 'JSON']), 'XML'),
    date: v.string(),
    minutes: v.string(),
  }),
  response: v.array(PlayByPlaySchema),
})
