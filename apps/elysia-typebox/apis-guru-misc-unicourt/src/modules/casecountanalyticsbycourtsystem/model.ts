import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbycourtsystemModel = {
  getCaseCountAnalyticsByCourtSystemQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbycourtsystemModel = {
  [k in keyof typeof CasecountanalyticsbycourtsystemModel]: UnwrapSchema<
    (typeof CasecountanalyticsbycourtsystemModel)[k]
  >
}
