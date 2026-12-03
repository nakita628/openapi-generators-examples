import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeinstancestatusModel = {
  GET_DescribeInstanceStatusQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    InstanceId: t.Optional(t.Array(t.String())),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    IncludeAllInstances: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeInstanceStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeInstanceStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeInstanceStatusQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeInstanceStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeInstanceStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeinstancestatusModel = {
  [k in keyof typeof ActionDescribeinstancestatusModel]: UnwrapSchema<
    (typeof ActionDescribeinstancestatusModel)[k]
  >
}
