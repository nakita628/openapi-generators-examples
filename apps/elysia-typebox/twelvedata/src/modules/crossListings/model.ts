import { t, type UnwrapSchema } from 'elysia'

export const CrossListingsModel = {
  GetCrossListingsQuery: t.Object({
    symbol: t.String(),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
  }),
} as const

export type CrossListingsModel = {
  [k in keyof typeof CrossListingsModel]: UnwrapSchema<(typeof CrossListingsModel)[k]>
}
