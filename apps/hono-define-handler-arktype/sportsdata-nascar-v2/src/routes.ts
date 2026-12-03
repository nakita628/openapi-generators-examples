import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DriverSchema = type({
  'BirthDate?': 'string | null',
  'BirthPlace?': 'string | null',
  'Chassis?': 'string | null',
  'Created?': 'string | null',
  'CrewChief?': 'string | null',
  'DriverID?': 'number.integer',
  'Engine?': 'string | null',
  'FirstName?': 'string | null',
  'Gender?': 'string | null',
  'Height?': 'number.integer | null',
  'LastName?': 'string | null',
  'Manufacturer?': 'string | null',
  'Number?': 'number.integer | null',
  'NumberDisplay?': 'string | null',
  'PhotoUrl?': 'string | null',
  'Sponsors?': 'string | null',
  'Team?': 'string | null',
  'Updated?': 'string | null',
  'Weight?': 'number.integer | null',
})

export type Driver = typeof DriverSchema.infer

export const DriverRaceSchema = type({
  'Bonus?': 'number | null',
  'Created?': 'string | null',
  'CurrentPosition?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DraftKingsSalary?': 'number.integer | null',
  'DriverID?': 'number.integer',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FastestLaps?': 'number | null',
  'FinalPosition?': 'number | null',
  'Laps?': 'number | null',
  'LapsLed?': 'number | null',
  'Manufacturer?': 'string | null',
  'Name?': 'string | null',
  'Number?': 'number.integer | null',
  'NumberDisplay?': 'string | null',
  'Penalty?': 'number | null',
  'Points?': 'number | null',
  'PoleFinalPosition?': 'number | null',
  'Poles?': 'number | null',
  'PositionDifferential?': 'number | null',
  'QualifyingSpeed?': 'number | null',
  'RaceID?': 'number.integer | null',
  'Season?': 'number.integer',
  'StartPosition?': 'number | null',
  'StatID?': 'number.integer',
  'Updated?': 'string | null',
  'Wins?': 'number | null',
})

export type DriverRace = typeof DriverRaceSchema.infer

export const DriverRaceProjectionSchema = type({
  'Bonus?': 'number | null',
  'Created?': 'string | null',
  'CurrentPosition?': 'number | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'DraftKingsSalary?': 'number.integer | null',
  'DriverID?': 'number.integer',
  'FantasyPoints?': 'number | null',
  'FantasyPointsDraftKings?': 'number | null',
  'FastestLaps?': 'number | null',
  'FinalPosition?': 'number | null',
  'Laps?': 'number | null',
  'LapsLed?': 'number | null',
  'Manufacturer?': 'string | null',
  'Name?': 'string | null',
  'Number?': 'number.integer | null',
  'NumberDisplay?': 'string | null',
  'Penalty?': 'number | null',
  'Points?': 'number | null',
  'PoleFinalPosition?': 'number | null',
  'Poles?': 'number | null',
  'PositionDifferential?': 'number | null',
  'QualifyingSpeed?': 'number | null',
  'RaceID?': 'number.integer | null',
  'Season?': 'number.integer',
  'StartPosition?': 'number | null',
  'StatID?': 'number.integer',
  'Updated?': 'string | null',
  'Wins?': 'number | null',
})

export type DriverRaceProjection = typeof DriverRaceProjectionSchema.infer

export const RaceSchema = type({
  'ActualLaps?': 'number.integer | null',
  'Broadcast?': 'string | null',
  'Canceled?': 'boolean',
  'Created?': 'string | null',
  'DateTime?': 'string | null',
  'Day?': 'string | null',
  'IsInProgress?': 'boolean',
  'IsOver?': 'boolean',
  'Name?': 'string | null',
  'PoleWinnerID?': 'number.integer | null',
  'RaceID?': 'number.integer',
  'RescheduledDateTime?': 'string | null',
  'RescheduledDay?': 'string | null',
  'ScheduledLaps?': 'number.integer | null',
  'Season?': 'number.integer',
  'SeriesID?': 'number.integer',
  'SeriesName?': 'string | null',
  'Track?': 'string | null',
  'Updated?': 'string | null',
  'WinnerID?': 'number.integer | null',
})

export type Race = typeof RaceSchema.infer

export const RaceResultSchema = type({
  'DriverRaces?': type(DriverRaceSchema).array(),
  'Race?': RaceSchema,
})

export type RaceResult = typeof RaceResultSchema.infer

export const SeriesSchema = type({ 'Name?': 'string | null', 'SeriesID?': 'number.integer' })

export type Series = typeof SeriesSchema.infer

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDriverRaceProjectionsRaceidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", raceid: 'string' })['~standard'] },
  response: { '~standard': type(DriverRaceProjectionSchema).array()['~standard'] },
})

export const getFormatDriverDriveridHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", driverid: 'string' })['~standard'] },
  response: { '~standard': DriverSchema['~standard'] },
})

export const getFormatDriversHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(DriverSchema).array()['~standard'] },
})

export const getFormatRaceresultRaceidHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", raceid: 'string' })['~standard'] },
  response: { '~standard': RaceResultSchema['~standard'] },
})

export const getFormatRacesSeasonHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'", season: 'string' })['~standard'] },
  response: { '~standard': type(RaceSchema).array()['~standard'] },
})

export const getFormatSeriesHandler = defineHandler({
  param: { '~standard': type({ format: "'xml' | 'json'" })['~standard'] },
  response: { '~standard': type(SeriesSchema).array()['~standard'] },
})
