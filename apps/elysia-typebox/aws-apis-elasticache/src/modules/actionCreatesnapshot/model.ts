import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatesnapshotModel = {
  GET_CreateSnapshotQuery: t.Object({
    ReplicationGroupId: t.Optional(t.String()),
    CacheClusterId: t.Optional(t.String()),
    SnapshotName: t.String(),
    KmsKeyId: t.Optional(t.String()),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('CreateSnapshot'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_CreateSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateSnapshotQuery: t.Object({
    Action: t.Literal('CreateSnapshot'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_CreateSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatesnapshotModel = {
  [k in keyof typeof ActionCreatesnapshotModel]: UnwrapSchema<(typeof ActionCreatesnapshotModel)[k]>
}
