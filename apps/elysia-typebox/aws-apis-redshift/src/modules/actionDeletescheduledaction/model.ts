import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletescheduledactionModel = {
  GET_DeleteScheduledActionQuery: t.Object({
    ScheduledActionName: t.String({ maxLength: 2147483647 }),
    Action: t.Literal('DeleteScheduledAction'),
    Version: t.Literal('2012-12-01'),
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
    Version: t.Literal('2012-12-01'),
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
