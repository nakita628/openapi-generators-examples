import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribereservedcachenodesModel = {
  GET_DescribeReservedCacheNodesQuery: t.Object({
    ReservedCacheNodeId: t.Optional(t.String()),
    ReservedCacheNodesOfferingId: t.Optional(t.String()),
    CacheNodeType: t.Optional(t.String()),
    Duration: t.Optional(t.String()),
    ProductDescription: t.Optional(t.String()),
    OfferingType: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedCacheNodes'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeReservedCacheNodesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeReservedCacheNodesQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeReservedCacheNodes'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeReservedCacheNodesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribereservedcachenodesModel = {
  [k in keyof typeof ActionDescribereservedcachenodesModel]: UnwrapSchema<
    (typeof ActionDescribereservedcachenodesModel)[k]
  >
}
