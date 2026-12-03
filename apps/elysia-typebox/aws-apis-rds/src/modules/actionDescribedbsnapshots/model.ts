import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribedbsnapshotsModel = {
  GET_DescribeDBSnapshotsQuery: t.Object({
    DBInstanceIdentifier: t.Optional(t.String()),
    DBSnapshotIdentifier: t.Optional(t.String()),
    SnapshotType: t.Optional(t.String()),
    Filters: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String()),
    IncludeShared: t.Optional(t.Boolean()),
    IncludePublic: t.Optional(t.Boolean()),
    DbiResourceId: t.Optional(t.String()),
    Action: t.Literal('DescribeDBSnapshots'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBSnapshotsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeDBSnapshots'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbsnapshotsModel = {
  [k in keyof typeof ActionDescribedbsnapshotsModel]: UnwrapSchema<
    (typeof ActionDescribedbsnapshotsModel)[k]
  >
}
