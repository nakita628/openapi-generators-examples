import { t, type UnwrapSchema } from 'elysia'

export const ConvertcurrencyModel = {
  convertcurrencyQuery: t.Object({
    license: t.String(),
    from: t.String(),
    to: t.String(),
    amount: t.String(),
  }),
  convertcurrencyResponse200: t.Object({
    Code: t.Optional(t.String()),
    Converted: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Currency: t.Optional(t.String()),
  }),
} as const

export type ConvertcurrencyModel = {
  [k in keyof typeof ConvertcurrencyModel]: UnwrapSchema<(typeof ConvertcurrencyModel)[k]>
}
