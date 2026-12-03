import { t, type UnwrapSchema } from 'elysia'

export const LogoModel = {
  GetLogoQuery: t.Object({
    symbol: t.String(),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
  }),
} as const

export type LogoModel = { [k in keyof typeof LogoModel]: UnwrapSchema<(typeof LogoModel)[k]> }
