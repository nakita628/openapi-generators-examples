import { t, type UnwrapSchema } from 'elysia'

export const HistoryModel = {
  getBetHistoryQuery: t.Object({
    dateFrom: t.String({
      pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$',
    }),
    dateTo: t.String({
      pattern: '^(\\\\d{4})-(\\\\d{2})-(\\\\d{2})T(\\\\d{2}):(\\\\d{2}):(\\\\d{2})$',
    }),
    fields: t.Optional(t.Array(t.String())),
    include: t.Optional(t.Array(t.String())),
    exclude: t.Optional(t.Array(t.String())),
    page: t.Optional(t.Number({ default: 1 })),
    pageSize: t.Optional(t.Number({ default: 100 })),
    sort: t.Optional(t.String({ default: 'transDateTime,asc' })),
    settled: t.Optional(t.Boolean()),
  }),
  getBetHistoryHeaders: t.Object({
    apikey: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    apisecret: t.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
    apiticket: t.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
  }),
} as const

export type HistoryModel = {
  [k in keyof typeof HistoryModel]: UnwrapSchema<(typeof HistoryModel)[k]>
}
