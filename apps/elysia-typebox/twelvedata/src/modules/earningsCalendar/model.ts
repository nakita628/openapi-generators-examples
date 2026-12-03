import { t, type UnwrapSchema } from 'elysia'

export const EarningsCalendarModel = {
  GetEarningsCalendarQuery: t.Object({
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['JSON', 'CSV'], { default: 'JSON' })),
    delimiter: t.Optional(t.String({ default: ';' })),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    dp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 2 })),
  }),
} as const

export type EarningsCalendarModel = {
  [k in keyof typeof EarningsCalendarModel]: UnwrapSchema<(typeof EarningsCalendarModel)[k]>
}
