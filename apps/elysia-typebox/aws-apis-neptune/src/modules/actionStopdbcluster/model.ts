import { t, type UnwrapSchema } from 'elysia'

export const ActionStopdbclusterModel = {
  GET_StopDBClusterQuery: t.Object({
    DBClusterIdentifier: t.String(),
    Action: t.Literal('StopDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_StopDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StopDBClusterQuery: t.Object({
    Action: t.Literal('StopDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_StopDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStopdbclusterModel = {
  [k in keyof typeof ActionStopdbclusterModel]: UnwrapSchema<(typeof ActionStopdbclusterModel)[k]>
}
