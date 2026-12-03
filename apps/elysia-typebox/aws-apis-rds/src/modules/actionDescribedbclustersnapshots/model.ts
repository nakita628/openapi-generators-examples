import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribedbclustersnapshotsModel = {
  GET_DescribeDBClusterSnapshotsQuery: t.Object({
    DBClusterIdentifier: t.Optional(t.String()),
    DBClusterSnapshotIdentifier: t.Optional(t.String()),
    SnapshotType: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    IncludeShared: t.Optional(t.Boolean()),
    IncludePublic: t.Optional(t.Boolean()),
    DbClusterResourceId: t.Optional(t.String()),
    Action: t.Literal('DescribeDBClusterSnapshots'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBClusterSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBClusterSnapshotsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBClusterSnapshots'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBClusterSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbclustersnapshotsModel = {
  [k in keyof typeof ActionDescribedbclustersnapshotsModel]: UnwrapSchema<
    (typeof ActionDescribedbclustersnapshotsModel)[k]
  >
}
