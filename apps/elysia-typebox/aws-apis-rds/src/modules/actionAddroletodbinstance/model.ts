import { t, type UnwrapSchema } from 'elysia'

export const ActionAddroletodbinstanceModel = {
  GET_AddRoleToDBInstanceQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    RoleArn: t.String(),
    FeatureName: t.String(),
    Action: t.Literal('AddRoleToDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_AddRoleToDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AddRoleToDBInstanceQuery: t.Object({
    Action: t.Literal('AddRoleToDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_AddRoleToDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAddroletodbinstanceModel = {
  [k in keyof typeof ActionAddroletodbinstanceModel]: UnwrapSchema<
    (typeof ActionAddroletodbinstanceModel)[k]
  >
}
