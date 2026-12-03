import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribedbclusterbacktracksModel = {
  GET_DescribeDBClusterBacktracksQuery: t.Object({
    DBClusterIdentifier: t.String(),
    BacktrackIdentifier: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBClusterBacktracks'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBClusterBacktracksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBClusterBacktracksQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBClusterBacktracks'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBClusterBacktracksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbclusterbacktracksModel = {
  [k in keyof typeof ActionDescribedbclusterbacktracksModel]: UnwrapSchema<
    (typeof ActionDescribedbclusterbacktracksModel)[k]
  >
}
