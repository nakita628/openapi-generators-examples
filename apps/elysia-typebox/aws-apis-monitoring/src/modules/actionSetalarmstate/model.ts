import { t, type UnwrapSchema } from 'elysia'

export const ActionSetalarmstateModel = {
  GET_SetAlarmStateQuery: t.Object({
    AlarmName: t.String({ minLength: 1, maxLength: 255 }),
    StateValue: t.UnionEnum(['OK', 'ALARM', 'INSUFFICIENT_DATA'], { default: undefined }),
    StateReason: t.String({ minLength: 0, maxLength: 1023 }),
    StateReasonData: t.Optional(t.String({ minLength: 0, maxLength: 4000 })),
    Action: t.Literal('SetAlarmState'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_SetAlarmStateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetAlarmStateQuery: t.Object({
    Action: t.Literal('SetAlarmState'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_SetAlarmStateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetalarmstateModel = {
  [k in keyof typeof ActionSetalarmstateModel]: UnwrapSchema<(typeof ActionSetalarmstateModel)[k]>
}
