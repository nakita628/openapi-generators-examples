import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbynormjudgeModel = {
  getCaseCountAnalyticsByNormJudgeQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbynormjudgeModel = {
  [k in keyof typeof CasecountanalyticsbynormjudgeModel]: UnwrapSchema<
    (typeof CasecountanalyticsbynormjudgeModel)[k]
  >
}
