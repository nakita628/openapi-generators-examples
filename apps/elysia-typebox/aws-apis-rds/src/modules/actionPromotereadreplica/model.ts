import { t, type UnwrapSchema } from 'elysia'

export const ActionPromotereadreplicaModel = {
  GET_PromoteReadReplicaQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    BackupRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PreferredBackupWindow: t.Optional(t.String()),
    Action: t.Literal('PromoteReadReplica'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_PromoteReadReplicaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PromoteReadReplicaQuery: t.Object({
    Action: t.Literal('PromoteReadReplica'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_PromoteReadReplicaHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPromotereadreplicaModel = {
  [k in keyof typeof ActionPromotereadreplicaModel]: UnwrapSchema<
    (typeof ActionPromotereadreplicaModel)[k]
  >
}
