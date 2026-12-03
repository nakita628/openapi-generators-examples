import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DriverSchema = v.partial(
  v.object({
    BirthDate: v.nullable(v.string()),
    BirthPlace: v.nullable(v.string()),
    Chassis: v.nullable(v.string()),
    Created: v.nullable(v.string()),
    CrewChief: v.nullable(v.string()),
    DriverID: v.pipe(v.number(), v.integer()),
    Engine: v.nullable(v.string()),
    FirstName: v.nullable(v.string()),
    Gender: v.nullable(v.string()),
    Height: v.nullable(v.pipe(v.number(), v.integer())),
    LastName: v.nullable(v.string()),
    Manufacturer: v.nullable(v.string()),
    Number: v.nullable(v.pipe(v.number(), v.integer())),
    NumberDisplay: v.nullable(v.string()),
    PhotoUrl: v.nullable(v.string()),
    Sponsors: v.nullable(v.string()),
    Team: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
    Weight: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Driver = v.InferOutput<typeof DriverSchema>

export const DriverRaceSchema = v.partial(
  v.object({
    Bonus: v.nullable(v.number()),
    Created: v.nullable(v.string()),
    CurrentPosition: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
    DriverID: v.pipe(v.number(), v.integer()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FastestLaps: v.nullable(v.number()),
    FinalPosition: v.nullable(v.number()),
    Laps: v.nullable(v.number()),
    LapsLed: v.nullable(v.number()),
    Manufacturer: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    Number: v.nullable(v.pipe(v.number(), v.integer())),
    NumberDisplay: v.nullable(v.string()),
    Penalty: v.nullable(v.number()),
    Points: v.nullable(v.number()),
    PoleFinalPosition: v.nullable(v.number()),
    Poles: v.nullable(v.number()),
    PositionDifferential: v.nullable(v.number()),
    QualifyingSpeed: v.nullable(v.number()),
    RaceID: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.pipe(v.number(), v.integer()),
    StartPosition: v.nullable(v.number()),
    StatID: v.pipe(v.number(), v.integer()),
    Updated: v.nullable(v.string()),
    Wins: v.nullable(v.number()),
  }),
)

export type DriverRace = v.InferOutput<typeof DriverRaceSchema>

export const DriverRaceProjectionSchema = v.partial(
  v.object({
    Bonus: v.nullable(v.number()),
    Created: v.nullable(v.string()),
    CurrentPosition: v.nullable(v.number()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    DraftKingsSalary: v.nullable(v.pipe(v.number(), v.integer())),
    DriverID: v.pipe(v.number(), v.integer()),
    FantasyPoints: v.nullable(v.number()),
    FantasyPointsDraftKings: v.nullable(v.number()),
    FastestLaps: v.nullable(v.number()),
    FinalPosition: v.nullable(v.number()),
    Laps: v.nullable(v.number()),
    LapsLed: v.nullable(v.number()),
    Manufacturer: v.nullable(v.string()),
    Name: v.nullable(v.string()),
    Number: v.nullable(v.pipe(v.number(), v.integer())),
    NumberDisplay: v.nullable(v.string()),
    Penalty: v.nullable(v.number()),
    Points: v.nullable(v.number()),
    PoleFinalPosition: v.nullable(v.number()),
    Poles: v.nullable(v.number()),
    PositionDifferential: v.nullable(v.number()),
    QualifyingSpeed: v.nullable(v.number()),
    RaceID: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.pipe(v.number(), v.integer()),
    StartPosition: v.nullable(v.number()),
    StatID: v.pipe(v.number(), v.integer()),
    Updated: v.nullable(v.string()),
    Wins: v.nullable(v.number()),
  }),
)

export type DriverRaceProjection = v.InferOutput<typeof DriverRaceProjectionSchema>

export const RaceSchema = v.partial(
  v.object({
    ActualLaps: v.nullable(v.pipe(v.number(), v.integer())),
    Broadcast: v.nullable(v.string()),
    Canceled: v.boolean(),
    Created: v.nullable(v.string()),
    DateTime: v.nullable(v.string()),
    Day: v.nullable(v.string()),
    IsInProgress: v.boolean(),
    IsOver: v.boolean(),
    Name: v.nullable(v.string()),
    PoleWinnerID: v.nullable(v.pipe(v.number(), v.integer())),
    RaceID: v.pipe(v.number(), v.integer()),
    RescheduledDateTime: v.nullable(v.string()),
    RescheduledDay: v.nullable(v.string()),
    ScheduledLaps: v.nullable(v.pipe(v.number(), v.integer())),
    Season: v.pipe(v.number(), v.integer()),
    SeriesID: v.pipe(v.number(), v.integer()),
    SeriesName: v.nullable(v.string()),
    Track: v.nullable(v.string()),
    Updated: v.nullable(v.string()),
    WinnerID: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type Race = v.InferOutput<typeof RaceSchema>

export const RaceResultSchema = v.partial(
  v.object({ DriverRaces: v.array(DriverRaceSchema), Race: RaceSchema }),
)

export type RaceResult = v.InferOutput<typeof RaceResultSchema>

export const SeriesSchema = v.partial(
  v.object({ Name: v.nullable(v.string()), SeriesID: v.pipe(v.number(), v.integer()) }),
)

export type Series = v.InferOutput<typeof SeriesSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDriverRaceProjectionsRaceidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }),
  response: v.array(DriverRaceProjectionSchema),
})

export const getFormatDriverDriveridHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), driverid: v.string() }),
  response: DriverSchema,
})

export const getFormatDriversHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(DriverSchema),
})

export const getFormatRaceresultRaceidHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }),
  response: RaceResultSchema,
})

export const getFormatRacesSeasonHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), season: v.string() }),
  response: v.array(RaceSchema),
})

export const getFormatSeriesHandler = defineHandler({
  param: v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
  response: v.array(SeriesSchema),
})
