import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeeventcategoriesModel = {
  GET_DescribeEventCategoriesQuery: t.Object({
    SourceType: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DescribeEventCategories'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeEventCategoriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeEventCategoriesQuery: t.Object({
    Action: t.Literal('DescribeEventCategories'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeEventCategoriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeeventcategoriesModel = {
  [k in keyof typeof ActionDescribeeventcategoriesModel]: UnwrapSchema<
    (typeof ActionDescribeeventcategoriesModel)[k]
  >
}
