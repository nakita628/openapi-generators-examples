import { t, type UnwrapSchema } from 'elysia'

export const ActionPromotereadreplicadbclusterModel = {
  GET_PromoteReadReplicaDBClusterQuery: t.Object({
    DBClusterIdentifier: t.String(),
    Action: t.Literal('PromoteReadReplicaDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_PromoteReadReplicaDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PromoteReadReplicaDBClusterQuery: t.Object({
    Action: t.Literal('PromoteReadReplicaDBCluster'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_PromoteReadReplicaDBClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPromotereadreplicadbclusterModel = {
  [k in keyof typeof ActionPromotereadreplicadbclusterModel]: UnwrapSchema<
    (typeof ActionPromotereadreplicadbclusterModel)[k]
  >
}
