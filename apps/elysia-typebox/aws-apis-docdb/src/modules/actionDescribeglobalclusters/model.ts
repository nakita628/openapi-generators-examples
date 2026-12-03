import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribeglobalclustersModel = {
  GET_DescribeGlobalClustersQuery: t.Object({
    GlobalClusterIdentifier: t.Optional(
      t.String({ pattern: '[A-Za-z][0-9A-Za-z-:._]*', minLength: 1, maxLength: 255 }),
    ),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeGlobalClusters'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeGlobalClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeGlobalClustersQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeGlobalClusters'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeGlobalClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeglobalclustersModel = {
  [k in keyof typeof ActionDescribeglobalclustersModel]: UnwrapSchema<
    (typeof ActionDescribeglobalclustersModel)[k]
  >
}
