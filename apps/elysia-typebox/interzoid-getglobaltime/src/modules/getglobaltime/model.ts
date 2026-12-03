import { t, type UnwrapSchema } from 'elysia'

export const GetglobaltimeModel = {
  getglobaltimeQuery: t.Object({ license: t.String(), locale: t.String() }),
  getglobaltimeResponse200: t.Object({
    ClockTime: t.Optional(t.String()),
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    CurrentDate: t.Optional(t.String()),
    CurrentTime: t.Optional(t.String()),
    Day: t.Optional(t.String()),
    Hour: t.Optional(t.String()),
    Locale: t.Optional(t.String()),
    Minute: t.Optional(t.String()),
    Month: t.Optional(t.String()),
    MonthNumber: t.Optional(t.String()),
    Second: t.Optional(t.String()),
    TimeStamp: t.Optional(t.String()),
    Weekday: t.Optional(t.String()),
    Year: t.Optional(t.String()),
    Zone: t.Optional(t.String()),
  }),
} as const

export type GetglobaltimeModel = {
  [k in keyof typeof GetglobaltimeModel]: UnwrapSchema<(typeof GetglobaltimeModel)[k]>
}
