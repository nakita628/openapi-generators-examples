import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbycasefileddateModel = {
  getCaseCountAnalyticsByCaseFiledDateQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    groupBy: t.UnionEnum(['Yearly', 'Quarterly', 'Monthly', 'Weekly'], { default: undefined }),
  }),
} as const

export type CasecountanalyticsbycasefileddateModel = {
  [k in keyof typeof CasecountanalyticsbycasefileddateModel]: UnwrapSchema<
    (typeof CasecountanalyticsbycasefileddateModel)[k]
  >
}
