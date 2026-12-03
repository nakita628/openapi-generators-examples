import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedbinstanceModel = {
  GET_DeleteDBInstanceQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    SkipFinalSnapshot: t.Optional(t.Boolean()),
    FinalDBSnapshotIdentifier: t.Optional(t.String()),
    DeleteAutomatedBackups: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteDBInstanceQuery: t.Object({
    Action: t.Literal('DeleteDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletedbinstanceModel = {
  [k in keyof typeof ActionDeletedbinstanceModel]: UnwrapSchema<
    (typeof ActionDeletedbinstanceModel)[k]
  >
}
