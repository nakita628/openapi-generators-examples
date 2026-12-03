import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbinstanceautomatedbackupModel = {
  GET_DeleteDBInstanceAutomatedBackupQuery: t.Object({
    DbiResourceId: t.Optional(t.String()),
    DBInstanceAutomatedBackupsArn: t.Optional(t.String()),
    Action: t.Literal('DeleteDBInstanceAutomatedBackup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBInstanceAutomatedBackupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBInstanceAutomatedBackupQuery: t.Object({
    Action: t.Literal('DeleteDBInstanceAutomatedBackup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBInstanceAutomatedBackupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbinstanceautomatedbackupModel = {
  [k in keyof typeof ActionDeletedbinstanceautomatedbackupModel]: UnwrapSchema<
    (typeof ActionDeletedbinstanceautomatedbackupModel)[k]
  >
}
