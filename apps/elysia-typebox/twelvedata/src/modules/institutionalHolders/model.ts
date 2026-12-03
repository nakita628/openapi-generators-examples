import { t, type UnwrapSchema } from 'elysia'

export const InstitutionalHoldersModel = {
  GetInstitutionalHoldersQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    country: t.Optional(t.String()),
  }),
} as const

export type InstitutionalHoldersModel = {
  [k in keyof typeof InstitutionalHoldersModel]: UnwrapSchema<(typeof InstitutionalHoldersModel)[k]>
}
