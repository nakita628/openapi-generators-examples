import { t, type UnwrapSchema } from 'elysia'

export const CorrectionSearchModel = {
  getCorrection_searchQuery: t.Object({
    query: t.Optional(t.String()),
    locale: t.Optional(t.Union([t.String(), t.Null()])),
  }),
} as const

export type CorrectionSearchModel = {
  [k in keyof typeof CorrectionSearchModel]: UnwrapSchema<(typeof CorrectionSearchModel)[k]>
}
