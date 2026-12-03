import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribestorageModel = {
  GET_DescribeStorageQuery: t.Object({
    Action: t.Literal('DescribeStorage'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribeStorageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeStorageQuery: t.Object({
    Action: t.Literal('DescribeStorage'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribeStorageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribestorageModel = {
  [k in keyof typeof ActionDescribestorageModel]: UnwrapSchema<
    (typeof ActionDescribestorageModel)[k]
  >
}
