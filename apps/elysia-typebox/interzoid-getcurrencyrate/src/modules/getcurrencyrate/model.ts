import { t, type UnwrapSchema } from 'elysia'

export const GetcurrencyrateModel = {
  getcurrencyrateQuery: t.Object({ license: t.String(), symbol: t.String() }),
  getcurrencyrateResponse200: t.Object({
    Code: t.Optional(t.String()),
    Country: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Name: t.Optional(t.String()),
    Rate: t.Optional(t.String()),
    Symbol: t.Optional(t.String()),
  }),
} as const

export type GetcurrencyrateModel = {
  [k in keyof typeof GetcurrencyrateModel]: UnwrapSchema<(typeof GetcurrencyrateModel)[k]>
}
