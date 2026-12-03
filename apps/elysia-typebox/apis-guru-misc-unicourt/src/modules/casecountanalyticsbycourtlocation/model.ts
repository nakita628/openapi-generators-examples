import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbycourtlocationModel = {
  getCaseCountAnalyticsByCourtLocationQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbycourtlocationModel = {
  [k in keyof typeof CasecountanalyticsbycourtlocationModel]: UnwrapSchema<
    (typeof CasecountanalyticsbycourtlocationModel)[k]
  >
}
