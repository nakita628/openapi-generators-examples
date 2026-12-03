import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbycasetypeModel = {
  getCaseCountAnalyticsByCaseTypeQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbycasetypeModel = {
  [k in keyof typeof CasecountanalyticsbycasetypeModel]: UnwrapSchema<
    (typeof CasecountanalyticsbycasetypeModel)[k]
  >
}
