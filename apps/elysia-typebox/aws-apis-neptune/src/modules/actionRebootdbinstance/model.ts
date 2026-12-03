import { t, type UnwrapSchema } from 'elysia'

export const ActionRebootdbinstanceModel = {
  GET_RebootDBInstanceQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    ForceFailover: t.Optional(t.Boolean()),
    Action: t.Literal('RebootDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RebootDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RebootDBInstanceQuery: t.Object({
    Action: t.Literal('RebootDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RebootDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRebootdbinstanceModel = {
  [k in keyof typeof ActionRebootdbinstanceModel]: UnwrapSchema<
    (typeof ActionRebootdbinstanceModel)[k]
  >
}
