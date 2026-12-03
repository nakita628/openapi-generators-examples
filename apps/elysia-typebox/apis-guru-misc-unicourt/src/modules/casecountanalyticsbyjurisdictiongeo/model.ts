import { t, type UnwrapSchema } from 'elysia'

export const CasecountanalyticsbyjurisdictiongeoModel = {
  getCaseCountAnalyticsByJurisdictionGeoQuery: t.Object({
    q: t.Optional(t.String({ maxLength: 2048 })),
    pageNumber: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
} as const

export type CasecountanalyticsbyjurisdictiongeoModel = {
  [k in keyof typeof CasecountanalyticsbyjurisdictiongeoModel]: UnwrapSchema<
    (typeof CasecountanalyticsbyjurisdictiongeoModel)[k]
  >
}
