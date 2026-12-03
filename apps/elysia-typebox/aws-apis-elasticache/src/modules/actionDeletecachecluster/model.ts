import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletecacheclusterModel = {
  GET_DeleteCacheClusterQuery: t.Object({
    CacheClusterId: t.String(),
    FinalSnapshotIdentifier: t.Optional(t.String()),
    Action: t.Literal('DeleteCacheCluster'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DeleteCacheClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteCacheClusterQuery: t.Object({
    Action: t.Literal('DeleteCacheCluster'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DeleteCacheClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletecacheclusterModel = {
  [k in keyof typeof ActionDeletecacheclusterModel]: UnwrapSchema<
    (typeof ActionDeletecacheclusterModel)[k]
  >
}
