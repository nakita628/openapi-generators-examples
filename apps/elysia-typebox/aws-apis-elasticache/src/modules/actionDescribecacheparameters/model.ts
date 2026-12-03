import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribecacheparametersModel = {
  GET_DescribeCacheParametersQuery: t.Object({
    CacheParameterGroupName: t.String(),
    Source: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeCacheParameters'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeCacheParametersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeCacheParametersQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeCacheParameters'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeCacheParametersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribecacheparametersModel = {
  [k in keyof typeof ActionDescribecacheparametersModel]: UnwrapSchema<
    (typeof ActionDescribecacheparametersModel)[k]
  >
}
