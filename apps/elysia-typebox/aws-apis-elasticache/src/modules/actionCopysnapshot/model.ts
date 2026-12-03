import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCopysnapshotModel = {
  GET_CopySnapshotQuery: t.Object({
    SourceSnapshotName: t.String(),
    TargetSnapshotName: t.String(),
    TargetBucket: t.Optional(t.String()),
    KmsKeyId: t.Optional(t.String()),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CopySnapshot'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CopySnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CopySnapshotQuery: t.Object({
    Action: t.Literal('CopySnapshot'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CopySnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCopysnapshotModel = {
  [k in keyof typeof ActionCopysnapshotModel]: UnwrapSchema<(typeof ActionCopysnapshotModel)[k]>
}
