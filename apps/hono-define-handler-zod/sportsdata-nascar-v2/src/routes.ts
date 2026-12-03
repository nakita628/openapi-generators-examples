import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DriverSchema = z.object({
  BirthDate: z.string().nullable().exactOptional(),
  BirthPlace: z.string().nullable().exactOptional(),
  Chassis: z.string().nullable().exactOptional(),
  Created: z.string().nullable().exactOptional(),
  CrewChief: z.string().nullable().exactOptional(),
  DriverID: z.int().exactOptional(),
  Engine: z.string().nullable().exactOptional(),
  FirstName: z.string().nullable().exactOptional(),
  Gender: z.string().nullable().exactOptional(),
  Height: z.int().nullable().exactOptional(),
  LastName: z.string().nullable().exactOptional(),
  Manufacturer: z.string().nullable().exactOptional(),
  Number: z.int().nullable().exactOptional(),
  NumberDisplay: z.string().nullable().exactOptional(),
  PhotoUrl: z.string().nullable().exactOptional(),
  Sponsors: z.string().nullable().exactOptional(),
  Team: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Weight: z.int().nullable().exactOptional(),
})

export type Driver = z.infer<typeof DriverSchema>

export const DriverRaceSchema = z.object({
  Bonus: z.number().nullable().exactOptional(),
  Created: z.string().nullable().exactOptional(),
  CurrentPosition: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DraftKingsSalary: z.int().nullable().exactOptional(),
  DriverID: z.int().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FastestLaps: z.number().nullable().exactOptional(),
  FinalPosition: z.number().nullable().exactOptional(),
  Laps: z.number().nullable().exactOptional(),
  LapsLed: z.number().nullable().exactOptional(),
  Manufacturer: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Number: z.int().nullable().exactOptional(),
  NumberDisplay: z.string().nullable().exactOptional(),
  Penalty: z.number().nullable().exactOptional(),
  Points: z.number().nullable().exactOptional(),
  PoleFinalPosition: z.number().nullable().exactOptional(),
  Poles: z.number().nullable().exactOptional(),
  PositionDifferential: z.number().nullable().exactOptional(),
  QualifyingSpeed: z.number().nullable().exactOptional(),
  RaceID: z.int().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  StartPosition: z.number().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Wins: z.number().nullable().exactOptional(),
})

export type DriverRace = z.infer<typeof DriverRaceSchema>

export const DriverRaceProjectionSchema = z.object({
  Bonus: z.number().nullable().exactOptional(),
  Created: z.string().nullable().exactOptional(),
  CurrentPosition: z.number().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  DraftKingsSalary: z.int().nullable().exactOptional(),
  DriverID: z.int().exactOptional(),
  FantasyPoints: z.number().nullable().exactOptional(),
  FantasyPointsDraftKings: z.number().nullable().exactOptional(),
  FastestLaps: z.number().nullable().exactOptional(),
  FinalPosition: z.number().nullable().exactOptional(),
  Laps: z.number().nullable().exactOptional(),
  LapsLed: z.number().nullable().exactOptional(),
  Manufacturer: z.string().nullable().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  Number: z.int().nullable().exactOptional(),
  NumberDisplay: z.string().nullable().exactOptional(),
  Penalty: z.number().nullable().exactOptional(),
  Points: z.number().nullable().exactOptional(),
  PoleFinalPosition: z.number().nullable().exactOptional(),
  Poles: z.number().nullable().exactOptional(),
  PositionDifferential: z.number().nullable().exactOptional(),
  QualifyingSpeed: z.number().nullable().exactOptional(),
  RaceID: z.int().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  StartPosition: z.number().nullable().exactOptional(),
  StatID: z.int().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  Wins: z.number().nullable().exactOptional(),
})

export type DriverRaceProjection = z.infer<typeof DriverRaceProjectionSchema>

export const RaceSchema = z.object({
  ActualLaps: z.int().nullable().exactOptional(),
  Broadcast: z.string().nullable().exactOptional(),
  Canceled: z.boolean().exactOptional(),
  Created: z.string().nullable().exactOptional(),
  DateTime: z.string().nullable().exactOptional(),
  Day: z.string().nullable().exactOptional(),
  IsInProgress: z.boolean().exactOptional(),
  IsOver: z.boolean().exactOptional(),
  Name: z.string().nullable().exactOptional(),
  PoleWinnerID: z.int().nullable().exactOptional(),
  RaceID: z.int().exactOptional(),
  RescheduledDateTime: z.string().nullable().exactOptional(),
  RescheduledDay: z.string().nullable().exactOptional(),
  ScheduledLaps: z.int().nullable().exactOptional(),
  Season: z.int().exactOptional(),
  SeriesID: z.int().exactOptional(),
  SeriesName: z.string().nullable().exactOptional(),
  Track: z.string().nullable().exactOptional(),
  Updated: z.string().nullable().exactOptional(),
  WinnerID: z.int().nullable().exactOptional(),
})

export type Race = z.infer<typeof RaceSchema>

export const RaceResultSchema = z.object({
  DriverRaces: z.array(DriverRaceSchema).exactOptional(),
  Race: RaceSchema.exactOptional(),
})

export type RaceResult = z.infer<typeof RaceResultSchema>

export const SeriesSchema = z.object({
  Name: z.string().nullable().exactOptional(),
  SeriesID: z.int().exactOptional(),
})

export type Series = z.infer<typeof SeriesSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDriverRaceProjectionsRaceidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }),
  response: z.array(DriverRaceProjectionSchema),
})

export const getFormatDriverDriveridHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), driverid: z.string() }),
  response: DriverSchema,
})

export const getFormatDriversHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(DriverSchema),
})

export const getFormatRaceresultRaceidHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }),
  response: RaceResultSchema,
})

export const getFormatRacesSeasonHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml'), season: z.string() }),
  response: z.array(RaceSchema),
})

export const getFormatSeriesHandler = defineHandler({
  param: z.object({ format: z.enum(['xml', 'json']).default('xml') }),
  response: z.array(SeriesSchema),
})
