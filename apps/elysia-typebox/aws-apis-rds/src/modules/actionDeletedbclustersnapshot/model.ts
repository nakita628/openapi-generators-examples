import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbclustersnapshotModel = {
  GET_DeleteDBClusterSnapshotQuery: t.Object({
    DBClusterSnapshotIdentifier: t.String(),
    Action: t.Literal('DeleteDBClusterSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBClusterSnapshotQuery: t.Object({
    Action: t.Literal('DeleteDBClusterSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbclustersnapshotModel = {
  [k in keyof typeof ActionDeletedbclustersnapshotModel]: UnwrapSchema<
    (typeof ActionDeletedbclustersnapshotModel)[k]
  >
}
