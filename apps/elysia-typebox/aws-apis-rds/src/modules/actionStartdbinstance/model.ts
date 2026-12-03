import { t, type UnwrapSchema } from 'elysia'

export const ActionStartdbinstanceModel = {
  GET_StartDBInstanceQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    Action: t.Literal('StartDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_StartDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartDBInstanceQuery: t.Object({
    Action: t.Literal('StartDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_StartDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartdbinstanceModel = {
  [k in keyof typeof ActionStartdbinstanceModel]: UnwrapSchema<
    (typeof ActionStartdbinstanceModel)[k]
  >
}
