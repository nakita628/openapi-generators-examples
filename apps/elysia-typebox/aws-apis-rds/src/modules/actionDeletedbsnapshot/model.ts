import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbsnapshotModel = {
  GET_DeleteDBSnapshotQuery: t.Object({
    DBSnapshotIdentifier: t.String(),
    Action: t.Literal('DeleteDBSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBSnapshotQuery: t.Object({
    Action: t.Literal('DeleteDBSnapshot'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbsnapshotModel = {
  [k in keyof typeof ActionDeletedbsnapshotModel]: UnwrapSchema<
    (typeof ActionDeletedbsnapshotModel)[k]
  >
}
