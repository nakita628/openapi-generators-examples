import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbycaseclassModel = {
  getCaseCountAnalyticsByCaseClassQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbycaseclassModel = {
  [k in keyof typeof CasecountanalyticsbycaseclassModel]: UnwrapSchema<
    (typeof CasecountanalyticsbycaseclassModel)[k]
  >
}
