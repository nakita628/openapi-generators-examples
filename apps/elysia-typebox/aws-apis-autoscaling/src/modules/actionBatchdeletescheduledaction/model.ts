import { t, type UnwrapSchema } from 'elysia'

export const ActionBatchdeletescheduledactionModel = {
  GET_BatchDeleteScheduledActionQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    ScheduledActionNames: t.Array(t.String({ minLength: 1, maxLength: 255 })),
    Action: t.Literal('BatchDeleteScheduledAction'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_BatchDeleteScheduledActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_BatchDeleteScheduledActionQuery: t.Object({
    Action: t.Literal('BatchDeleteScheduledAction'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_BatchDeleteScheduledActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionBatchdeletescheduledactionModel = {
  [k in keyof typeof ActionBatchdeletescheduledactionModel]: UnwrapSchema<
    (typeof ActionBatchdeletescheduledactionModel)[k]
  >
}
