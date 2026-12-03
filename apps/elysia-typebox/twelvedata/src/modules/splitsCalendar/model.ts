import { t, type UnwrapSchema } from 'elysia'
import { SplitsCalendarResponseItemSchema } from '../../components/schemas'

export const SplitsCalendarModel = {
  GetSplitsCalendarQuery: t.Object({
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
    page: t.Optional(t.String({ default: '1' })),
  }),
  GetSplitsCalendarResponse200: t.Array(SplitsCalendarResponseItemSchema),
} as const

export type SplitsCalendarModel = {
  [k in keyof typeof SplitsCalendarModel]: UnwrapSchema<(typeof SplitsCalendarModel)[k]>
}
