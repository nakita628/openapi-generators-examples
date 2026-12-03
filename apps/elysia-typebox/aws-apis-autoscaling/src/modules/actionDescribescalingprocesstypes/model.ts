import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribescalingprocesstypesModel = {
  GET_DescribeScalingProcessTypesQuery: t.Object({
    Action: t.Literal('DescribeScalingProcessTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeScalingProcessTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeScalingProcessTypesQuery: t.Object({
    Action: t.Literal('DescribeScalingProcessTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeScalingProcessTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribescalingprocesstypesModel = {
  [k in keyof typeof ActionDescribescalingprocesstypesModel]: UnwrapSchema<
    (typeof ActionDescribescalingprocesstypesModel)[k]
  >
}
