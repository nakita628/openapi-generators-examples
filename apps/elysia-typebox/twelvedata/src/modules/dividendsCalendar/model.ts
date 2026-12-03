import { t, type UnwrapSchema } from 'elysia'
import { DividendsCalendarItemSchema } from '../../components/schemas'

export const DividendsCalendarModel = {
  GetDividendsCalendarQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 100 })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
  }),
  GetDividendsCalendarResponse200: t.Array(DividendsCalendarItemSchema),
} as const

export type DividendsCalendarModel = {
  [k in keyof typeof DividendsCalendarModel]: UnwrapSchema<(typeof DividendsCalendarModel)[k]>
}
