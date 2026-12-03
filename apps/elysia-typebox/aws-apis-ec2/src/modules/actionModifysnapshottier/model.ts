import { t, type UnwrapSchema } from 'elysia'

export const ActionModifysnapshottierModel = {
  GET_ModifySnapshotTierQuery: t.Object({
    SnapshotId: t.String(),
    StorageTier: t.Optional(t.Literal('archive')),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ModifySnapshotTier'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifySnapshotTierHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifySnapshotTierQuery: t.Object({
    Action: t.Literal('ModifySnapshotTier'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifySnapshotTierHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifysnapshottierModel = {
  [k in keyof typeof ActionModifysnapshottierModel]: UnwrapSchema<
    (typeof ActionModifysnapshottierModel)[k]
  >
}
