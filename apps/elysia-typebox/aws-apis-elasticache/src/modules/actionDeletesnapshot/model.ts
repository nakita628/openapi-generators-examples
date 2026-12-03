import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletesnapshotModel = {
  GET_DeleteSnapshotQuery: t.Object({
    SnapshotName: t.String(),
    Action: t.Literal('DeleteSnapshot'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DeleteSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteSnapshotQuery: t.Object({
    Action: t.Literal('DeleteSnapshot'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DeleteSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletesnapshotModel = {
  [k in keyof typeof ActionDeletesnapshotModel]: UnwrapSchema<(typeof ActionDeletesnapshotModel)[k]>
}
