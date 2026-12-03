import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeaccountattributesModel = {
  GET_DescribeAccountAttributesQuery: t.Object({
    AttributeName: t.Optional(
      t.Array(t.UnionEnum(['supported-platforms', 'default-vpc'], { default: undefined })),
    ),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeAccountAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeAccountAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAccountAttributesQuery: t.Object({
    Action: t.Literal('DescribeAccountAttributes'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeAccountAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeaccountattributesModel = {
  [k in keyof typeof ActionDescribeaccountattributesModel]: UnwrapSchema<
    (typeof ActionDescribeaccountattributesModel)[k]
  >
}
