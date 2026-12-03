import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbynormattorneyModel = {
  getCaseCountAnalyticsByNormAttorneyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbynormattorneyModel = {
  [k in keyof typeof CasecountanalyticsbynormattorneyModel]: UnwrapSchema<
    (typeof CasecountanalyticsbynormattorneyModel)[k]
  >
}
