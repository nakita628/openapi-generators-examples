import { t, type UnwrapSchema } from 'elysia'

export const ComparisonShoppingPagesModel = {
  getComparison_shopping_pagesFindQuery: t.Object({
    id: t.Optional(t.String()),
    slug: t.Optional(t.String()),
  }),
  getComparison_shopping_pagesByIdParams: t.Object({ id: t.String() }),
  getComparison_shopping_pagesByIdListingsParams: t.Object({ id: t.String() }),
  getComparison_shopping_pagesByIdListingsQuery: t.Object({
    condition: t.String(),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 24 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getComparison_shopping_pagesByIdReviewsParams: t.Object({ id: t.String() }),
} as const

export type ComparisonShoppingPagesModel = {
  [k in keyof typeof ComparisonShoppingPagesModel]: UnwrapSchema<
    (typeof ComparisonShoppingPagesModel)[k]
  >
}
