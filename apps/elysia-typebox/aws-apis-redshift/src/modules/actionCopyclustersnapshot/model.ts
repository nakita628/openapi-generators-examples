import { t, type UnwrapSchema } from 'elysia'

export const ActionCopyclustersnapshotModel = {
  GET_CopyClusterSnapshotQuery: t.Object({
    SourceSnapshotIdentifier: t.String({ maxLength: 2147483647 }),
    SourceSnapshotClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    TargetSnapshotIdentifier: t.String({ maxLength: 2147483647 }),
    ManualSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('CopyClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_CopyClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CopyClusterSnapshotQuery: t.Object({
    Action: t.Literal('CopyClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_CopyClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCopyclustersnapshotModel = {
  [k in keyof typeof ActionCopyclustersnapshotModel]: UnwrapSchema<
    (typeof ActionCopyclustersnapshotModel)[k]
  >
}
