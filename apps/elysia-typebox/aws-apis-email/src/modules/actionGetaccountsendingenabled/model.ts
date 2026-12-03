import { t, type UnwrapSchema } from 'elysia'

export const ActionGetaccountsendingenabledModel = {
  GET_GetAccountSendingEnabledQuery: t.Object({
    Action: t.Literal('GetAccountSendingEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_GetAccountSendingEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetAccountSendingEnabledQuery: t.Object({
    Action: t.Literal('GetAccountSendingEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_GetAccountSendingEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetaccountsendingenabledModel = {
  [k in keyof typeof ActionGetaccountsendingenabledModel]: UnwrapSchema<
    (typeof ActionGetaccountsendingenabledModel)[k]
  >
}
