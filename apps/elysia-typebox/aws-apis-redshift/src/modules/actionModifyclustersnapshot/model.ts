import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyclustersnapshotModel = {
  GET_ModifyClusterSnapshotQuery: t.Object({
    SnapshotIdentifier: t.String({ maxLength: 2147483647 }),
    ManualSnapshotRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Force: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifyClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyClusterSnapshotQuery: t.Object({
    Action: t.Literal('ModifyClusterSnapshot'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifyClusterSnapshotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyclustersnapshotModel = {
  [k in keyof typeof ActionModifyclustersnapshotModel]: UnwrapSchema<
    (typeof ActionModifyclustersnapshotModel)[k]
  >
}
