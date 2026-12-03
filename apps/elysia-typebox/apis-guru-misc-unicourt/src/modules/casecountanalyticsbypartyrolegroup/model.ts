import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbypartyrolegroupModel = {
  getCaseCountAnalyticsByPartyRoleGroupQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbypartyrolegroupModel = {
  [k in keyof typeof CasecountanalyticsbypartyrolegroupModel]: UnwrapSchema<
    (typeof CasecountanalyticsbypartyrolegroupModel)[k]
  >
}
