import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbypartyroleModel = {
  getCaseCountAnalyticsByPartyRoleQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbypartyroleModel = {
  [k in keyof typeof CasecountanalyticsbypartyroleModel]: UnwrapSchema<
    (typeof CasecountanalyticsbypartyroleModel)[k]
  >
}
