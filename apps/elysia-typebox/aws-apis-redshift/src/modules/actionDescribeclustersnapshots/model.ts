import { t, type UnwrapSchema } from 'elysia'
import { SnapshotSortingEntitySchema } from '../../components/schemas'

export const ActionDescribeclustersnapshotsModel = {
  GET_DescribeClusterSnapshotsQuery: t.Object({
    ClusterIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotIdentifier: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotArn: t.Optional(t.String({ maxLength: 2147483647 })),
    SnapshotType: t.Optional(t.String({ maxLength: 2147483647 })),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Marker: t.Optional(t.String({ maxLength: 2147483647 })),
    OwnerAccount: t.Optional(t.String({ maxLength: 2147483647 })),
    TagKeys: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    TagValues: t.Optional(t.Array(t.String({ maxLength: 2147483647 }))),
    ClusterExists: t.Optional(t.Boolean()),
    SortingEntities: t.Optional(t.Array(t.Intersect([SnapshotSortingEntitySchema, t.Unknown()]))),
    Action: t.Literal('DescribeClusterSnapshots'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeClusterSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeClusterSnapshotsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeClusterSnapshots'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeClusterSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeclustersnapshotsModel = {
  [k in keyof typeof ActionDescribeclustersnapshotsModel]: UnwrapSchema<
    (typeof ActionDescribeclustersnapshotsModel)[k]
  >
}
