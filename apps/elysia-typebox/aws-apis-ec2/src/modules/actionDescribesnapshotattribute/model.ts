import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribesnapshotattributeModel = {
  GET_DescribeSnapshotAttributeQuery: t.Object({
    Attribute: t.UnionEnum(['productCodes', 'createVolumePermission'], { default: undefined }),
    SnapshotId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeSnapshotAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeSnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeSnapshotAttributeQuery: t.Object({
    Action: t.Literal('DescribeSnapshotAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeSnapshotAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribesnapshotattributeModel = {
  [k in keyof typeof ActionDescribesnapshotattributeModel]: UnwrapSchema<
    (typeof ActionDescribesnapshotattributeModel)[k]
  >
}
