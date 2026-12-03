import { t, type UnwrapSchema } from 'elysia'
import { NodeConfigurationOptionsFilterSchema } from '../../components/schemas'

export const ActionDescribenodeconfigurationoptionsModel = {
  GET_DescribeNodeConfigurationOptionsQuery: t.Object({
    ActionType: t.UnionEnum(['restore-cluster', 'recommend-node-config', 'resize-cluster'], {
      default: undefined,
    }),
    ClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotArn: t.Optional(t.String({ maxLength: 2147483647 })),
    OwnerAccount: t.Optional(t.String({ maxLength: 2147483647 })),
    Filter: t.Optional(t.Array(t.Intersect([NodeConfigurationOptionsFilterSchema, t.Unknown()]))),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribeNodeConfigurationOptions'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeNodeConfigurationOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeNodeConfigurationOptionsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeNodeConfigurationOptions'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeNodeConfigurationOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribenodeconfigurationoptionsModel = {
  [k in keyof typeof ActionDescribenodeconfigurationoptionsModel]: UnwrapSchema<
    (typeof ActionDescribenodeconfigurationoptionsModel)[k]
  >
}
