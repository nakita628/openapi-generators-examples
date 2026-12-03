import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbynormpartyModel = {
  getCaseCountAnalyticsByNormPartyQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbynormpartyModel = {
  [k in keyof typeof CasecountanalyticsbynormpartyModel]: UnwrapSchema<
    (typeof CasecountanalyticsbynormpartyModel)[k]
  >
}
