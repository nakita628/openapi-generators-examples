import { t } from 'elysia'

export const CountryReadSchema = t.Object(
  {
    confirmed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    critical: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deaths: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lastChange: t.Optional(t.Date()),
    lastUpdate: t.Optional(t.Date()),
    latitude: t.Optional(t.Number()),
    longitude: t.Optional(t.Number()),
    name: t.Optional(t.String()),
    recovered: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { description: '' },
)

export const DailyReportReadSchema = t.Object({}, { description: '' })
