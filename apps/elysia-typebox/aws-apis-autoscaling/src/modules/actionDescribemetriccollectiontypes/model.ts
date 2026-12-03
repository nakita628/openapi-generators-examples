import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribemetriccollectiontypesModel = {
  GET_DescribeMetricCollectionTypesQuery: t.Object({
    Action: t.Literal('DescribeMetricCollectionTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeMetricCollectionTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeMetricCollectionTypesQuery: t.Object({
    Action: t.Literal('DescribeMetricCollectionTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeMetricCollectionTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribemetriccollectiontypesModel = {
  [k in keyof typeof ActionDescribemetriccollectiontypesModel]: UnwrapSchema<
    (typeof ActionDescribemetriccollectiontypesModel)[k]
  >
}
