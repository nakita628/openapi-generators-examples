import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const DriverSchema = Schema.Struct({
  BirthDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  BirthPlace: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Chassis: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CrewChief: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DriverID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Engine: Schema.optionalKey(Schema.NullOr(Schema.String)),
  FirstName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Height: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  LastName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Manufacturer: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  NumberDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PhotoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Sponsors: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Team: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Driver = Schema.Schema.Type<typeof DriverSchema>

export const DriverRaceSchema = Schema.Struct({
  Bonus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DriverID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FastestLaps: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FinalPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Laps: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LapsLed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Manufacturer: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  NumberDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Penalty: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PoleFinalPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Poles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PositionDifferential: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  QualifyingSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RaceID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type DriverRace = Schema.Schema.Type<typeof DriverRaceSchema>

export const DriverRaceProjectionSchema = Schema.Struct({
  Bonus: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  CurrentPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DraftKingsSalary: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  DriverID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  FantasyPoints: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FantasyPointsDraftKings: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FastestLaps: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  FinalPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Laps: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  LapsLed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Manufacturer: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Number: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  NumberDisplay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Penalty: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Points: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PoleFinalPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  Poles: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  PositionDifferential: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  QualifyingSpeed: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  RaceID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  StartPosition: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  StatID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Wins: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type DriverRaceProjection = Schema.Schema.Type<typeof DriverRaceProjectionSchema>

export const RaceSchema = Schema.Struct({
  ActualLaps: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Broadcast: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Canceled: Schema.optionalKey(Schema.Boolean),
  Created: Schema.optionalKey(Schema.NullOr(Schema.String)),
  DateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Day: Schema.optionalKey(Schema.NullOr(Schema.String)),
  IsInProgress: Schema.optionalKey(Schema.Boolean),
  IsOver: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  PoleWinnerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  RaceID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  RescheduledDateTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  RescheduledDay: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ScheduledLaps: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  Season: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeriesID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  SeriesName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Track: Schema.optionalKey(Schema.NullOr(Schema.String)),
  Updated: Schema.optionalKey(Schema.NullOr(Schema.String)),
  WinnerID: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type Race = Schema.Schema.Type<typeof RaceSchema>

export const RaceResultSchema = Schema.Struct({
  DriverRaces: Schema.optionalKey(Schema.Array(DriverRaceSchema)),
  Race: Schema.optionalKey(RaceSchema),
})

export type RaceResult = Schema.Schema.Type<typeof RaceResultSchema>

export const SeriesSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  SeriesID: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Series = Schema.Schema.Type<typeof SeriesSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getFormatDriverRaceProjectionsRaceidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      raceid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DriverRaceProjectionSchema)),
})

export const getFormatDriverDriveridHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      driverid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(DriverSchema),
})

export const getFormatDriversHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DriverSchema)),
})

export const getFormatRaceresultRaceidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      raceid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RaceResultSchema),
})

export const getFormatRacesSeasonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
      season: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RaceSchema)),
})

export const getFormatSeriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['xml', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('xml')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesSchema)),
})
