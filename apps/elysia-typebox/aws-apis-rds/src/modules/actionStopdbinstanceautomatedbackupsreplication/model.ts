import { t, type UnwrapSchema } from 'elysia'

export const ActionStopdbinstanceautomatedbackupsreplicationModel = {
  GET_StopDBInstanceAutomatedBackupsReplicationQuery: t.Object({
    SourceDBInstanceArn: t.String(),
    Action: t.Literal('StopDBInstanceAutomatedBackupsReplication'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_StopDBInstanceAutomatedBackupsReplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StopDBInstanceAutomatedBackupsReplicationQuery: t.Object({
    Action: t.Literal('StopDBInstanceAutomatedBackupsReplication'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_StopDBInstanceAutomatedBackupsReplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStopdbinstanceautomatedbackupsreplicationModel = {
  [k in keyof typeof ActionStopdbinstanceautomatedbackupsreplicationModel]: UnwrapSchema<
    (typeof ActionStopdbinstanceautomatedbackupsreplicationModel)[k]
  >
}
