import { t, type UnwrapSchema } from 'elysia'
import { IntegerOptionalSchema, StringSchema, StringListSchema } from '../../components/schemas'

export const ActionModifydbproxytargetgroupModel = {
  GET_ModifyDBProxyTargetGroupQuery: t.Object({
    TargetGroupName: t.String(),
    DBProxyName: t.String(),
    ConnectionPoolConfig: t.Optional(
      t.ObjectString(
        {
          MaxConnectionsPercent: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
          MaxIdleConnectionsPercent: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
          ConnectionBorrowTimeout: t.Optional(t.Intersect([IntegerOptionalSchema, t.Unknown()])),
          SessionPinningFilters: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          InitQuery: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'Specifies the settings that control the size and behavior of the connection pool associated with a <code>DBProxyTargetGroup</code>.',
        },
      ),
    ),
    NewName: t.Optional(t.String()),
    Action: t.Literal('ModifyDBProxyTargetGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ModifyDBProxyTargetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyDBProxyTargetGroupQuery: t.Object({
    Action: t.Literal('ModifyDBProxyTargetGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ModifyDBProxyTargetGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifydbproxytargetgroupModel = {
  [k in keyof typeof ActionModifydbproxytargetgroupModel]: UnwrapSchema<
    (typeof ActionModifydbproxytargetgroupModel)[k]
  >
}
