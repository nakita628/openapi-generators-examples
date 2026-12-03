import { t, type UnwrapSchema } from 'elysia'

export const ActionTerminateinstanceinautoscalinggroupModel = {
  GET_TerminateInstanceInAutoScalingGroupQuery: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 19 }),
    ShouldDecrementDesiredCapacity: t.Boolean(),
    Action: t.Literal('TerminateInstanceInAutoScalingGroup'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_TerminateInstanceInAutoScalingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TerminateInstanceInAutoScalingGroupQuery: t.Object({
    Action: t.Literal('TerminateInstanceInAutoScalingGroup'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_TerminateInstanceInAutoScalingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTerminateinstanceinautoscalinggroupModel = {
  [k in keyof typeof ActionTerminateinstanceinautoscalinggroupModel]: UnwrapSchema<
    (typeof ActionTerminateinstanceinautoscalinggroupModel)[k]
  >
}
