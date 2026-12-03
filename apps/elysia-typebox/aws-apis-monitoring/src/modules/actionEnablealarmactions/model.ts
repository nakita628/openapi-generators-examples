import { t, type UnwrapSchema } from 'elysia'

export const ActionEnablealarmactionsModel = {
  GET_EnableAlarmActionsQuery: t.Object({
    AlarmNames: t.Array(t.String({ minLength: 1, maxLength: 255 }), { maxItems: 100 }),
    Action: t.Literal('EnableAlarmActions'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_EnableAlarmActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableAlarmActionsQuery: t.Object({
    Action: t.Literal('EnableAlarmActions'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_EnableAlarmActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnablealarmactionsModel = {
  [k in keyof typeof ActionEnablealarmactionsModel]: UnwrapSchema<
    (typeof ActionEnablealarmactionsModel)[k]
  >
}
