import { t, type UnwrapSchema } from 'elysia'

export const ActionRemoverolefromdbinstanceModel = {
  GET_RemoveRoleFromDBInstanceQuery: t.Object({
    DBInstanceIdentifier: t.String(),
    RoleArn: t.String(),
    FeatureName: t.String(),
    Action: t.Literal('RemoveRoleFromDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RemoveRoleFromDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RemoveRoleFromDBInstanceQuery: t.Object({
    Action: t.Literal('RemoveRoleFromDBInstance'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RemoveRoleFromDBInstanceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRemoverolefromdbinstanceModel = {
  [k in keyof typeof ActionRemoverolefromdbinstanceModel]: UnwrapSchema<
    (typeof ActionRemoverolefromdbinstanceModel)[k]
  >
}
