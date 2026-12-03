import { t, type UnwrapSchema } from 'elysia'

export const ActionGetsmssandboxaccountstatusModel = {
  GET_GetSMSSandboxAccountStatusQuery: t.Object({
    Action: t.Literal('GetSMSSandboxAccountStatus'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_GetSMSSandboxAccountStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSMSSandboxAccountStatusQuery: t.Object({
    Action: t.Literal('GetSMSSandboxAccountStatus'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_GetSMSSandboxAccountStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetsmssandboxaccountstatusModel = {
  [k in keyof typeof ActionGetsmssandboxaccountstatusModel]: UnwrapSchema<
    (typeof ActionGetsmssandboxaccountstatusModel)[k]
  >
}
