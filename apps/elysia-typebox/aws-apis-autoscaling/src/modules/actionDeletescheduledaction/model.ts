import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletescheduledactionModel = {
  GET_DeleteScheduledActionQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    ScheduledActionName: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('DeleteScheduledAction'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DeleteScheduledActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteScheduledActionQuery: t.Object({
    Action: t.Literal('DeleteScheduledAction'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DeleteScheduledActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletescheduledactionModel = {
  [k in keyof typeof ActionDeletescheduledactionModel]: UnwrapSchema<
    (typeof ActionDeletescheduledactionModel)[k]
  >
}
