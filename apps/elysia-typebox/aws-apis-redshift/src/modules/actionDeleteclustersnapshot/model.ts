import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteclustersnapshotModel = {
  GET_DeleteClusterSnapshotQuery: t.Object({
    SnapshotIdentifier: t.String({ maxLength: 2147483647 }),
    SnapshotClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('DeleteClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteClusterSnapshotQuery: t.Object({
    Action: t.Literal('DeleteClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteclustersnapshotModel = {
  [k in keyof typeof ActionDeleteclustersnapshotModel]: UnwrapSchema<
    (typeof ActionDeleteclustersnapshotModel)[k]
  >
}
