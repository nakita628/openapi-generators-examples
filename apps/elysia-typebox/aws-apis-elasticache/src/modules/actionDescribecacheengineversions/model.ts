import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribecacheengineversionsModel = {
  GET_DescribeCacheEngineVersionsQuery: t.Object({
    Engine: t.Optional(t.String()),
    EngineVersion: t.Optional(t.String()),
    CacheParameterGroupFamily: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    DefaultOnly: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeCacheEngineVersions'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeCacheEngineVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeCacheEngineVersionsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeCacheEngineVersions'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeCacheEngineVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribecacheengineversionsModel = {
  [k in keyof typeof ActionDescribecacheengineversionsModel]: UnwrapSchema<
    (typeof ActionDescribecacheengineversionsModel)[k]
  >
}
