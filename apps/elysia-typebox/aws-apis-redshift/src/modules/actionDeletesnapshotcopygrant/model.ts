import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletesnapshotcopygrantModel = {
  GET_DeleteSnapshotCopyGrantQuery: t.Object({
    SnapshotCopyGrantName: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DeleteSnapshotCopyGrant'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DeleteSnapshotCopyGrantHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteSnapshotCopyGrantQuery: t.Object({
    Action: t.Literal('DeleteSnapshotCopyGrant'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DeleteSnapshotCopyGrantHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletesnapshotcopygrantModel = {
  [k in keyof typeof ActionDeletesnapshotcopygrantModel]: UnwrapSchema<
    (typeof ActionDeletesnapshotcopygrantModel)[k]
  >
}
