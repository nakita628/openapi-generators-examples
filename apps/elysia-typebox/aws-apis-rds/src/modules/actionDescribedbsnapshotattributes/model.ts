import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribedbsnapshotattributesModel = {
  GET_DescribeDBSnapshotAttributesQuery: t.Object({
    DBSnapshotIdentifier: t.String(),
    Action: t.Literal('DescribeDBSnapshotAttributes'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DescribeDBSnapshotAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeDBSnapshotAttributesQuery: t.Object({
    Action: t.Literal('DescribeDBSnapshotAttributes'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DescribeDBSnapshotAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribedbsnapshotattributesModel = {
  [k in keyof typeof ActionDescribedbsnapshotattributesModel]: UnwrapSchema<
    (typeof ActionDescribedbsnapshotattributesModel)[k]
  >
}
