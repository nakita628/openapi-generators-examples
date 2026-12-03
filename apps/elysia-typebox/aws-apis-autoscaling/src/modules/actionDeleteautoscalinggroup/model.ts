import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteautoscalinggroupModel = {
  GET_DeleteAutoScalingGroupQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    ForceDelete: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteAutoScalingGroup'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DeleteAutoScalingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteAutoScalingGroupQuery: t.Object({
    Action: t.Literal('DeleteAutoScalingGroup'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DeleteAutoScalingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteautoscalinggroupModel = {
  [k in keyof typeof ActionDeleteautoscalinggroupModel]: UnwrapSchema<
    (typeof ActionDeleteautoscalinggroupModel)[k]
  >
}
