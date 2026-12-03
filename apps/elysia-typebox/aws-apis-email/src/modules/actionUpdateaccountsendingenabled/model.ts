import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateaccountsendingenabledModel = {
  GET_UpdateAccountSendingEnabledQuery: t.Object({
    Enabled: t.Optional(t.Boolean()),
    Action: t.Literal('UpdateAccountSendingEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateAccountSendingEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateAccountSendingEnabledQuery: t.Object({
    Action: t.Literal('UpdateAccountSendingEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateAccountSendingEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateaccountsendingenabledModel = {
  [k in keyof typeof ActionUpdateaccountsendingenabledModel]: UnwrapSchema<
    (typeof ActionUpdateaccountsendingenabledModel)[k]
  >
}
