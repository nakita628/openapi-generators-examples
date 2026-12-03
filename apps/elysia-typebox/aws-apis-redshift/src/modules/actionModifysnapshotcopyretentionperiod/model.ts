import { t, type UnwrapSchema } from 'elysia'

export const ActionModifysnapshotcopyretentionperiodModel = {
  GET_ModifySnapshotCopyRetentionPeriodQuery: t.Object({
    ClusterIdentifier: t.String({ maxLength: 2147483647 }),
    RetentionPeriod: t.Integer({ maximum: 9007199254740991 }),
    Manual: t.Optional(t.Boolean()),
    Action: t.Literal('ModifySnapshotCopyRetentionPeriod'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_ModifySnapshotCopyRetentionPeriodHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifySnapshotCopyRetentionPeriodQuery: t.Object({
    Action: t.Literal('ModifySnapshotCopyRetentionPeriod'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_ModifySnapshotCopyRetentionPeriodHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifysnapshotcopyretentionperiodModel = {
  [k in keyof typeof ActionModifysnapshotcopyretentionperiodModel]: UnwrapSchema<
    (typeof ActionModifysnapshotcopyretentionperiodModel)[k]
  >
}
