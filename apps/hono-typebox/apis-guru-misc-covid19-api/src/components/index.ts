import { Type, type Static } from 'typebox'

export const CountryReadSchema = Type.Object(
  {
    confirmed: Type.Optional(Type.Integer()),
    critical: Type.Optional(Type.Integer()),
    deaths: Type.Optional(Type.Integer()),
    lastChange: Type.Optional(Type.String({ format: 'date-time' })),
    lastUpdate: Type.Optional(Type.String({ format: 'date-time' })),
    latitude: Type.Optional(Type.Number()),
    longitude: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    recovered: Type.Optional(Type.Integer()),
  },
  { description: '' },
)

export type CountryRead = Static<typeof CountryReadSchema>

export const DailyReportReadSchema = Type.Object({}, { description: '' })

export type DailyReportRead = Static<typeof DailyReportReadSchema>
