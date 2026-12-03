import { t, type UnwrapSchema } from 'elysia'

export const ActionPutscheduledupdategroupactionModel = {
  GET_PutScheduledUpdateGroupActionQuery: t.Object({
    AutoScalingGroupName: t.String({ minLength: 1, maxLength: 255 }),
    ScheduledActionName: t.String({ minLength: 1, maxLength: 255 }),
    Time: t.Optional(t.Date()),
    StartTime: t.Optional(t.Date()),
    EndTime: t.Optional(t.Date()),
    Recurrence: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    MinSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    MaxSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DesiredCapacity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    TimeZone: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    Action: t.Literal('PutScheduledUpdateGroupAction'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_PutScheduledUpdateGroupActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutScheduledUpdateGroupActionQuery: t.Object({
    Action: t.Literal('PutScheduledUpdateGroupAction'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_PutScheduledUpdateGroupActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutscheduledupdategroupactionModel = {
  [k in keyof typeof ActionPutscheduledupdategroupactionModel]: UnwrapSchema<
    (typeof ActionPutscheduledupdategroupactionModel)[k]
  >
}
