import { t, type UnwrapSchema } from 'elysia'

export const ActionRestoresnapshottierModel = {
  GET_RestoreSnapshotTierQuery: t.Object({
    SnapshotId: t.String(),
    TemporaryRestoreDays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PermanentRestore: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('RestoreSnapshotTier'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_RestoreSnapshotTierHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RestoreSnapshotTierQuery: t.Object({
    Action: t.Literal('RestoreSnapshotTier'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_RestoreSnapshotTierHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRestoresnapshottierModel = {
  [k in keyof typeof ActionRestoresnapshottierModel]: UnwrapSchema<
    (typeof ActionRestoresnapshottierModel)[k]
  >
}
