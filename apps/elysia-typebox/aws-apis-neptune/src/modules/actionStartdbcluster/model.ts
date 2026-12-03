import { t, type UnwrapSchema } from 'elysia'

export const ActionStartdbclusterModel = {
  GET_StartDBClusterQuery: t.Object({
    DBClusterIdentifier: t.String(),
    Action: t.Literal('StartDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_StartDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartDBClusterQuery: t.Object({
    Action: t.Literal('StartDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_StartDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartdbclusterModel = {
  [k in keyof typeof ActionStartdbclusterModel]: UnwrapSchema<(typeof ActionStartdbclusterModel)[k]>
}
