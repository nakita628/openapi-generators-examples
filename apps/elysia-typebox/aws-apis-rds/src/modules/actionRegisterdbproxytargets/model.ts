import { t, type UnwrapSchema } from 'elysia'

export const ActionRegisterdbproxytargetsModel = {
  GET_RegisterDBProxyTargetsQuery: t.Object({
    DBProxyName: t.String(),
    TargetGroupName: t.Optional(t.String()),
    DBInstanceIdentifiers: t.Optional(t.Array(t.String())),
    DBClusterIdentifiers: t.Optional(t.Array(t.String())),
    Action: t.Literal('RegisterDBProxyTargets'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_RegisterDBProxyTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RegisterDBProxyTargetsQuery: t.Object({
    Action: t.Literal('RegisterDBProxyTargets'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_RegisterDBProxyTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRegisterdbproxytargetsModel = {
  [k in keyof typeof ActionRegisterdbproxytargetsModel]: UnwrapSchema<
    (typeof ActionRegisterdbproxytargetsModel)[k]
  >
}
