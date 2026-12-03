import { t, type UnwrapSchema } from 'elysia'

export const ActionFailoverdbclusterModel = {
  GET_FailoverDBClusterQuery: t.Object({
    DBClusterIdentifier: t.Optional(t.String()),
    TargetDBInstanceIdentifier: t.Optional(t.String()),
    Action: t.Literal('FailoverDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_FailoverDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_FailoverDBClusterQuery: t.Object({
    Action: t.Literal('FailoverDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_FailoverDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionFailoverdbclusterModel = {
  [k in keyof typeof ActionFailoverdbclusterModel]: UnwrapSchema<
    (typeof ActionFailoverdbclusterModel)[k]
  >
}
