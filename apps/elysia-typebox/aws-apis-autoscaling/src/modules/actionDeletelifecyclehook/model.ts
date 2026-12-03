import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletelifecyclehookModel = {
  GET_DeleteLifecycleHookQuery: t.Object({
    LifecycleHookName: t.String({ pattern: '[A-Za-z0-9\\-_\\/]+', minLength: 1, maxLength: 255 }),
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('DeleteLifecycleHook'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DeleteLifecycleHookHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteLifecycleHookQuery: t.Object({
    Action: t.Literal('DeleteLifecycleHook'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DeleteLifecycleHookHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletelifecyclehookModel = {
  [k in keyof typeof ActionDeletelifecyclehookModel]: UnwrapSchema<
    (typeof ActionDeletelifecyclehookModel)[k]
  >
}
