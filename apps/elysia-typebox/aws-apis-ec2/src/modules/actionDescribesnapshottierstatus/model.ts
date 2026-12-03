import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribesnapshottierstatusModel = {
  GET_DescribeSnapshotTierStatusQuery: t.Object({
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribeSnapshotTierStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeSnapshotTierStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeSnapshotTierStatusQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeSnapshotTierStatus'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeSnapshotTierStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribesnapshottierstatusModel = {
  [k in keyof typeof ActionDescribesnapshottierstatusModel]: UnwrapSchema<
    (typeof ActionDescribesnapshottierstatusModel)[k]
  >
}
