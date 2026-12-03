import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreateclustersnapshotModel = {
  GET_CreateClusterSnapshotQuery: t.Object({
    SnapshotIdentifier: t.String({ maxLength: 2147483647 }),
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    ManualSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CreateClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateClusterSnapshotQuery: t.Object({
    Action: t.Literal('CreateClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CreateClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateclustersnapshotModel = {
  [k in keyof typeof ActionCreateclustersnapshotModel]: UnwrapSchema<
    (typeof ActionCreateclustersnapshotModel)[k]
  >
}
