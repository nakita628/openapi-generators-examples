import { t, type UnwrapSchema } from 'elysia'

export const ActionStartdbinstanceautomatedbackupsreplicationModel = {
  GET_StartDBInstanceAutomatedBackupsReplicationQuery: t.Object({
    SourceDBInstanceArn: t.String(),
    BackupRetentionPeriod: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    KmsKeyId: t.Optional(t.String()),
    PreSignedUrl: t.Optional(t.String()),
    Action: t.Literal('StartDBInstanceAutomatedBackupsReplication'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_StartDBInstanceAutomatedBackupsReplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartDBInstanceAutomatedBackupsReplicationQuery: t.Object({
    Action: t.Literal('StartDBInstanceAutomatedBackupsReplication'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_StartDBInstanceAutomatedBackupsReplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartdbinstanceautomatedbackupsreplicationModel = {
  [k in keyof typeof ActionStartdbinstanceautomatedbackupsreplicationModel]: UnwrapSchema<
    (typeof ActionStartdbinstanceautomatedbackupsreplicationModel)[k]
  >
}
