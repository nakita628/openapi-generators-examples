import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeinstancerefreshesModel = {
  GET_DescribeInstanceRefreshesQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    InstanceRefreshIds: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 255 }))),
    NextToken: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribeInstanceRefreshes'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeInstanceRefreshesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeInstanceRefreshesQuery: t.Object({
    Action: t.Literal('DescribeInstanceRefreshes'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeInstanceRefreshesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeinstancerefreshesModel = {
  [k in keyof typeof ActionDescribeinstancerefreshesModel]: UnwrapSchema<
    (typeof ActionDescribeinstancerefreshesModel)[k]
  >
}
