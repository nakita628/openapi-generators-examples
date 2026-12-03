import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribelifecyclehooksModel = {
  GET_DescribeLifecycleHooksQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    LifecycleHookNames: t.Optional(
      t.Array(t.String({ pattern: '[A-Za-z0-9\\-_\\/]+', minLength: 1, maxLength: 255 }), {
        maxItems: 50,
      }),
    ),
    Action: t.Literal('DescribeLifecycleHooks'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeLifecycleHooksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLifecycleHooksQuery: t.Object({
    Action: t.Literal('DescribeLifecycleHooks'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeLifecycleHooksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribelifecyclehooksModel = {
  [k in keyof typeof ActionDescribelifecyclehooksModel]: UnwrapSchema<
    (typeof ActionDescribelifecyclehooksModel)[k]
  >
}
