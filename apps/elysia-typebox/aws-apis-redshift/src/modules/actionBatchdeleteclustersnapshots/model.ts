import { t, type UnwrapSchema } from 'elysia'
import { DeleteClusterSnapshotMessageSchema } from '../../components/schemas'

export const ActionBatchdeleteclustersnapshotsModel = {
  GET_BatchDeleteClusterSnapshotsQuery: t.Object({
    Identifiers: t.Array(t.Intersect([DeleteClusterSnapshotMessageSchema, t.Unknown()])),
    Action: t.Literal('BatchDeleteClusterSnapshots'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_BatchDeleteClusterSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_BatchDeleteClusterSnapshotsQuery: t.Object({
    Action: t.Literal('BatchDeleteClusterSnapshots'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_BatchDeleteClusterSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionBatchdeleteclustersnapshotsModel = {
  [k in keyof typeof ActionBatchdeleteclustersnapshotsModel]: UnwrapSchema<
    (typeof ActionBatchdeleteclustersnapshotsModel)[k]
  >
}
