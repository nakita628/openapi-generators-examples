import { t, type UnwrapSchema } from 'elysia'

export const ExchangeScheduleModel = {
  GetExchangeScheduleQuery: t.Object({
    mic_name: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
    date: t.Optional(t.String()),
  }),
} as const

export type ExchangeScheduleModel = {
  [k in keyof typeof ExchangeScheduleModel]: UnwrapSchema<(typeof ExchangeScheduleModel)[k]>
}
