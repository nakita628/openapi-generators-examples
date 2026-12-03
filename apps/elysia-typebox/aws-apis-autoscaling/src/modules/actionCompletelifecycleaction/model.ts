import { t, type UnwrapSchema } from 'elysia'

export const ActionCompletelifecycleactionModel = {
  GET_CompleteLifecycleActionQuery: t.Object({
    LifecycleHookName: t.String({ pattern: '[A-Za-z0-9\\-_\\/]+', minLength: 1, maxLength: 255 }),
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 1600 }),
    LifecycleActionToken: t.Optional(t.String({ minLength: 36, maxLength: 36 })),
    LifecycleActionResult: t.String(),
    InstanceId: t.Optional(t.String({ minLength: 1, maxLength: 19 })),
    Action: t.Literal('CompleteLifecycleAction'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_CompleteLifecycleActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CompleteLifecycleActionQuery: t.Object({
    Action: t.Literal('CompleteLifecycleAction'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_CompleteLifecycleActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCompletelifecycleactionModel = {
  [k in keyof typeof ActionCompletelifecycleactionModel]: UnwrapSchema<
    (typeof ActionCompletelifecycleactionModel)[k]
  >
}
