import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbycourttypeModel = {
  getCaseCountAnalyticsByCourtTypeQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbycourttypeModel = {
  [k in keyof typeof CasecountanalyticsbycourttypeModel]: UnwrapSchema<
    (typeof CasecountanalyticsbycourttypeModel)[k]
  >
}
