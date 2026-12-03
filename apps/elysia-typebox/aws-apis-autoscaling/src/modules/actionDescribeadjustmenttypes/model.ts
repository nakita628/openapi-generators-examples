import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeadjustmenttypesModel = {
  GET_DescribeAdjustmentTypesQuery: t.Object({
    Action: t.Literal('DescribeAdjustmentTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeAdjustmentTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAdjustmentTypesQuery: t.Object({
    Action: t.Literal('DescribeAdjustmentTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeAdjustmentTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeadjustmenttypesModel = {
  [k in keyof typeof ActionDescribeadjustmenttypesModel]: UnwrapSchema<
    (typeof ActionDescribeadjustmenttypesModel)[k]
  >
}
