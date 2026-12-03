import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbyareaoflawModel = {
  getCaseCountAnalyticsByAreaOfLawQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbyareaoflawModel = {
  [k in keyof typeof CasecountanalyticsbyareaoflawModel]: UnwrapSchema<
    (typeof CasecountanalyticsbyareaoflawModel)[k]
  >
}
