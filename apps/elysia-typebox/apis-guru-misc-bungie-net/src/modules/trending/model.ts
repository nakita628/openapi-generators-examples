import { t, type UnwrapSchema } from 'elysia'

export const TrendingModel = {
  TrendingGetTrendingCategoryParams: t.Object({
    categoryId: t.String(),
    pageNumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TrendingGetTrendingEntryDetailParams: t.Object({
    identifier: t.String(),
    trendingEntryType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type TrendingModel = {
  [k in keyof typeof TrendingModel]: UnwrapSchema<(typeof TrendingModel)[k]>
}
