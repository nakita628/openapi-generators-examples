import { t, type UnwrapSchema } from 'elysia'

export const ActionPutlifecyclehookModel = {
  GET_PutLifecycleHookQuery: t.Object({
    LifecycleHookName: t.String({ pattern: '[A-Za-z0-9\\-_\\/]+', minLength: 1, maxLength: 255 }),
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    LifecycleTransition: t.Optional(t.String()),
    RoleARN: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    NotificationTargetARN: t.Optional(t.String({ minLength: 0, maxLength: 255 })),
    NotificationMetadata: t.Optional(t.String({ minLength: 1, maxLength: 1023 })),
    HeartbeatTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DefaultResult: t.Optional(t.String()),
    Action: t.Literal('PutLifecycleHook'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_PutLifecycleHookHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutLifecycleHookQuery: t.Object({
    Action: t.Literal('PutLifecycleHook'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_PutLifecycleHookHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutlifecyclehookModel = {
  [k in keyof typeof ActionPutlifecyclehookModel]: UnwrapSchema<
    (typeof ActionPutlifecyclehookModel)[k]
  >
}
