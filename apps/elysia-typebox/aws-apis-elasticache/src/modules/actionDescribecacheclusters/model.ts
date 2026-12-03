import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribecacheclustersModel = {
  GET_DescribeCacheClustersQuery: t.Object({
    CacheClusterId: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    ShowCacheNodeInfo: t.Optional(t.Boolean()),
    ShowCacheClustersNotInReplicationGroups: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeCacheClusters'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeCacheClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeCacheClustersQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeCacheClusters'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeCacheClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribecacheclustersModel = {
  [k in keyof typeof ActionDescribecacheclustersModel]: UnwrapSchema<
    (typeof ActionDescribecacheclustersModel)[k]
  >
}
