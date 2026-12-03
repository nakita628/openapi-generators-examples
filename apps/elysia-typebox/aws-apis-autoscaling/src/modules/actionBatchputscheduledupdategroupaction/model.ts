import { t, type UnwrapSchema } from 'elysia'
import { ScheduledUpdateGroupActionRequestSchema } from '../../components/schemas'

export const ActionBatchputscheduledupdategroupactionModel = {
  GET_BatchPutScheduledUpdateGroupActionQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    ScheduledUpdateGroupActions: t.Array(ScheduledUpdateGroupActionRequestSchema),
    Action: t.Literal('BatchPutScheduledUpdateGroupAction'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_BatchPutScheduledUpdateGroupActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_BatchPutScheduledUpdateGroupActionQuery: t.Object({
    Action: t.Literal('BatchPutScheduledUpdateGroupAction'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_BatchPutScheduledUpdateGroupActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionBatchputscheduledupdategroupactionModel = {
  [k in keyof typeof ActionBatchputscheduledupdategroupactionModel]: UnwrapSchema<
    (typeof ActionBatchputscheduledupdategroupactionModel)[k]
  >
}
