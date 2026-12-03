import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbycasetypegroupModel = {
  getCaseCountAnalyticsByCaseTypeGroupQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbycasetypegroupModel = {
  [k in keyof typeof CasecountanalyticsbycasetypegroupModel]: UnwrapSchema<
    (typeof CasecountanalyticsbycasetypegroupModel)[k]
  >
}
