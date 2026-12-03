import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbycourtModel = {
  getCaseCountAnalyticsByCourtQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbycourtModel = {
  [k in keyof typeof CasecountanalyticsbycourtModel]: UnwrapSchema<
    (typeof CasecountanalyticsbycourtModel)[k]
  >
}
