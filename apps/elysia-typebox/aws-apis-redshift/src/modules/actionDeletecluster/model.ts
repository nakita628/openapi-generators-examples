import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteclusterModel = {
  GET_DeleteClusterQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    SkipFinalClusterSnapshot: t.Optional(t.Boolean()),
    FinalClusterSnapshotIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    FinalClusterSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DeleteCluster'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteClusterQuery: t.Object({
    Action: t.Literal('DeleteCluster'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteclusterModel = {
  [k in keyof typeof ActionDeleteclusterModel]: UnwrapSchema<(typeof ActionDeleteclusterModel)[k]>
}
