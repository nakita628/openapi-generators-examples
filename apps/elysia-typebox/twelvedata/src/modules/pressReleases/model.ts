import { t, type UnwrapSchema } from 'elysia'

export const PressReleasesModel = {
  PressReleasesListParametersQuery: t.Object({
    symbol: t.Optional(t.String()),
    figi: t.Optional(t.String()),
    isin: t.Optional(t.String()),
    cusip: t.Optional(t.String()),
    exchange: t.Optional(t.String()),
    mic_code: t.Optional(t.String()),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
    timezone: t.Optional(t.String()),
    language: t.Optional(t.String()),
    outputsize: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 2 })),
    page: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 1 })),
  }),
} as const

export type PressReleasesModel = {
  [k in keyof typeof PressReleasesModel]: UnwrapSchema<(typeof PressReleasesModel)[k]>
}
