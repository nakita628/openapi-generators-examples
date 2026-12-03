import { t, type UnwrapSchema } from 'elysia'

export const ActionRebootcacheclusterModel = {
  GET_RebootCacheClusterQuery: t.Object({
    CacheClusterId: t.String(),
    CacheNodeIdsToReboot: t.Array(t.String()),
    Action: t.Literal('RebootCacheCluster'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_RebootCacheClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_RebootCacheClusterQuery: t.Object({
    Action: t.Literal('RebootCacheCluster'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_RebootCacheClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionRebootcacheclusterModel = {
  [k in keyof typeof ActionRebootcacheclusterModel]: UnwrapSchema<
    (typeof ActionRebootcacheclusterModel)[k]
  >
}
