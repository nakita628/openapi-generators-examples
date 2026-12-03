import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribesnapshotsModel = {
  GET_DescribeSnapshotsQuery: t.Object({
    ReplicationGroupId: t.Optional(t.String()),
    CacheClusterId: t.Optional(t.String()),
    SnapshotName: t.Optional(t.String()),
    SnapshotSource: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ShowNodeGroupConfig: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeSnapshots'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_DescribeSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeSnapshotsQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    Marker: t.Optional(t.String()),
    Action: t.Literal('DescribeSnapshots'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_DescribeSnapshotsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribesnapshotsModel = {
  [k in keyof typeof ActionDescribesnapshotsModel]: UnwrapSchema<
    (typeof ActionDescribesnapshotsModel)[k]
  >
}
