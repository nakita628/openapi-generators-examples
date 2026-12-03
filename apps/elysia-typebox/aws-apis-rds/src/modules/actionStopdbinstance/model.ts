import { t, type UnwrapSchema } from 'elysia'

export const ActionStopdbinstanceModel = {
  GET_StopDBInstanceQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    DBSnapshotIdentifier: t.Optional(t.String()),
    Action: t.Literal('StopDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_StopDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StopDBInstanceQuery: t.Object({
    Action: t.Literal('StopDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_StopDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStopdbinstanceModel = {
  [k in keyof typeof ActionStopdbinstanceModel]: UnwrapSchema<(typeof ActionStopdbinstanceModel)[k]>
}
