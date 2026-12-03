import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribedbclustersnapshotattributesModel = {
  GET_DescribeDBClusterSnapshotAttributesQuery: t.Object({
    DBClusterSnapshotIdentifier: t.String(),
    Action: t.Literal('DescribeDBClusterSnapshotAttributes'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBClusterSnapshotAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBClusterSnapshotAttributesQuery: t.Object({
    Action: t.Literal('DescribeDBClusterSnapshotAttributes'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBClusterSnapshotAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbclustersnapshotattributesModel = {
  [k in keyof typeof ActionDescribedbclustersnapshotattributesModel]: UnwrapSchema<
    (typeof ActionDescribedbclustersnapshotattributesModel)[k]
  >
}
