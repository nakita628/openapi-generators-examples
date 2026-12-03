import { t, type UnwrapSchema } from 'elysia'
import {
  SearchResultOfTrendingEntrySchema,
  TrendingTrendingCategoriesSchema,
  TrendingTrendingDetailSchema,
} from '../../components/schemas'

export const TrendingModel = {
  TrendingGetTrendingCategoriesResponse200: t.Object({
    Response: t.Optional(TrendingTrendingCategoriesSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  TrendingGetTrendingCategoryParams: t.Object({
    categoryId: t.String(),
    pageNumber: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  TrendingGetTrendingCategoryResponse200: t.Object({
    Response: t.Optional(SearchResultOfTrendingEntrySchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
  TrendingGetTrendingEntryDetailParams: t.Object({
    identifier: t.String(),
    trendingEntryType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The known entity types that you can have returned from Trending.',
    }),
  }),
  TrendingGetTrendingEntryDetailResponse200: t.Object({
    Response: t.Optional(TrendingTrendingDetailSchema),
    ErrorCode: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ThrottleSeconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    ErrorStatus: t.Optional(t.String()),
    Message: t.Optional(t.String()),
    MessageData: t.Optional(t.Record(t.String(), t.String())),
    DetailedErrorTrace: t.Optional(t.String()),
  }),
} as const

export type TrendingModel = {
  [k in keyof typeof TrendingModel]: UnwrapSchema<(typeof TrendingModel)[k]>
}
