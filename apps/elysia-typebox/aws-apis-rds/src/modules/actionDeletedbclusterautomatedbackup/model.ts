import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbclusterautomatedbackupModel = {
  GET_DeleteDBClusterAutomatedBackupQuery: t.Object({
    DbClusterResourceId: t.String(),
    Action: t.Literal('DeleteDBClusterAutomatedBackup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBClusterAutomatedBackupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBClusterAutomatedBackupQuery: t.Object({
    Action: t.Literal('DeleteDBClusterAutomatedBackup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBClusterAutomatedBackupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbclusterautomatedbackupModel = {
  [k in keyof typeof ActionDeletedbclusterautomatedbackupModel]: UnwrapSchema<
    (typeof ActionDeletedbclusterautomatedbackupModel)[k]
  >
}
