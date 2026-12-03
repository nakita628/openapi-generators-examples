import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribelifecyclehooktypesModel = {
  GET_DescribeLifecycleHookTypesQuery: t.Object({
    Action: t.Literal('DescribeLifecycleHookTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeLifecycleHookTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLifecycleHookTypesQuery: t.Object({
    Action: t.Literal('DescribeLifecycleHookTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeLifecycleHookTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribelifecyclehooktypesModel = {
  [k in keyof typeof ActionDescribelifecyclehooktypesModel]: UnwrapSchema<
    (typeof ActionDescribelifecyclehooktypesModel)[k]
  >
}
