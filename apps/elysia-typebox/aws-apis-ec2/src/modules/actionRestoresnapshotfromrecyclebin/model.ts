import { t, type UnwrapSchema } from 'elysia'

export const ActionRestoresnapshotfromrecyclebinModel = {
  GET_RestoreSnapshotFromRecycleBinQuery: t.Object({
    SnapshotId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RestoreSnapshotFromRecycleBin'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RestoreSnapshotFromRecycleBinHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreSnapshotFromRecycleBinQuery: t.Object({
    Action: t.Literal('RestoreSnapshotFromRecycleBin'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RestoreSnapshotFromRecycleBinHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoresnapshotfromrecyclebinModel = {
  [k in keyof typeof ActionRestoresnapshotfromrecyclebinModel]: UnwrapSchema<
    (typeof ActionRestoresnapshotfromrecyclebinModel)[k]
  >
}
