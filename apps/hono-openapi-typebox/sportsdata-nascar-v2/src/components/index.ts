import { Type, type Static } from 'typebox'

export const DriverSchema = Type.Object(
  {
    BirthDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    BirthPlace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Chassis: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Created: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CrewChief: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DriverID: Type.Optional(Type.Integer()),
    Engine: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    FirstName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Gender: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Height: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    LastName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Manufacturer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    NumberDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PhotoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Sponsors: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Team: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Weight: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Driver' },
)

export type Driver = Static<typeof DriverSchema>

export const DriverRaceSchema = Type.Object(
  {
    Bonus: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Created: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CurrentPosition: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DriverID: Type.Optional(Type.Integer()),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FastestLaps: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FinalPosition: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Laps: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LapsLed: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Manufacturer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    NumberDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Penalty: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Points: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PoleFinalPosition: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Poles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PositionDifferential: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    QualifyingSpeed: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RaceID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    StartPosition: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StatID: Type.Optional(Type.Integer()),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Wins: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'DriverRace' },
)

export type DriverRace = Static<typeof DriverRaceSchema>

export const DriverRaceProjectionSchema = Type.Object(
  {
    Bonus: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Created: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    CurrentPosition: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DraftKingsSalary: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    DriverID: Type.Optional(Type.Integer()),
    FantasyPoints: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FantasyPointsDraftKings: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FastestLaps: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    FinalPosition: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Laps: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    LapsLed: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Manufacturer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Number: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    NumberDisplay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Penalty: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Points: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PoleFinalPosition: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    Poles: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    PositionDifferential: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    QualifyingSpeed: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    RaceID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    StartPosition: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    StatID: Type.Optional(Type.Integer()),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Wins: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'DriverRaceProjection' },
)

export type DriverRaceProjection = Static<typeof DriverRaceProjectionSchema>

export const RaceSchema = Type.Object(
  {
    ActualLaps: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Broadcast: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Canceled: Type.Optional(Type.Boolean()),
    Created: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    DateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Day: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    IsInProgress: Type.Optional(Type.Boolean()),
    IsOver: Type.Optional(Type.Boolean()),
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    PoleWinnerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    RaceID: Type.Optional(Type.Integer()),
    RescheduledDateTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    RescheduledDay: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ScheduledLaps: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    Season: Type.Optional(Type.Integer()),
    SeriesID: Type.Optional(Type.Integer()),
    SeriesName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Track: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    Updated: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    WinnerID: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'Race' },
)

export type Race = Static<typeof RaceSchema>

export const RaceResultSchema = Type.Object(
  { DriverRaces: Type.Optional(Type.Array(DriverRaceSchema)), Race: Type.Optional(RaceSchema) },
  { ref: 'RaceResult' },
)

export type RaceResult = Static<typeof RaceResultSchema>

export const SeriesSchema = Type.Object(
  {
    Name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    SeriesID: Type.Optional(Type.Integer()),
  },
  { ref: 'Series' },
)

export type Series = Static<typeof SeriesSchema>

export const ApiKeyHeaderSecurityScheme = {
  in: 'header',
  name: 'Ocp-Apim-Subscription-Key',
  type: 'apiKey',
}
export const ApiKeyQuerySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }
