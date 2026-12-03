import { t, type UnwrapSchema } from 'elysia'

export const AmzModel = {
  requestBuyRecommendationQuery: t.Object({ url: t.String() }),
  requestProductQuery: t.Object({ url: t.String(), size: t.Optional(t.String()) }),
  keywordSearchQuery: t.Object({
    keyword: t.String(),
    domainCode: t.String(),
    sortBy: t.Optional(t.String({ default: 'relevanceblender' })),
    numberOfProducts: t.Optional(t.Integer({ maximum: 9007199254740991, default: '20' })),
  }),
} as const

export type AmzModel = { [k in keyof typeof AmzModel]: UnwrapSchema<(typeof AmzModel)[k]> }
