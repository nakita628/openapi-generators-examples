import { t, type UnwrapSchema } from 'elysia'

export const ActionDeregisterdbproxytargetsModel = {
  GET_DeregisterDBProxyTargetsQuery: t.Object({
    DBProxyName: t.String(),
    TargetGroupName: t.Optional(t.String()),
    DBInstanceIdentifiers: t.Optional(t.Array(t.String())),
    DBClusterIdentifiers: t.Optional(t.Array(t.String())),
    Action: t.Literal('DeregisterDBProxyTargets'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeregisterDBProxyTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeregisterDBProxyTargetsQuery: t.Object({
    Action: t.Literal('DeregisterDBProxyTargets'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeregisterDBProxyTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeregisterdbproxytargetsModel = {
  [k in keyof typeof ActionDeregisterdbproxytargetsModel]: UnwrapSchema<
    (typeof ActionDeregisterdbproxytargetsModel)[k]
  >
}
