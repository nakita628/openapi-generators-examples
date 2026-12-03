import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletesmssandboxphonenumberModel = {
  GET_DeleteSMSSandboxPhoneNumberQuery: t.Object({
    PhoneNumber: t.String({ pattern: '^(\\+[0-9]{8,}|[0-9]{0,9})$', maxLength: 20 }),
    Action: t.Literal('DeleteSMSSandboxPhoneNumber'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_DeleteSMSSandboxPhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteSMSSandboxPhoneNumberQuery: t.Object({
    Action: t.Literal('DeleteSMSSandboxPhoneNumber'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_DeleteSMSSandboxPhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletesmssandboxphonenumberModel = {
  [k in keyof typeof ActionDeletesmssandboxphonenumberModel]: UnwrapSchema<
    (typeof ActionDeletesmssandboxphonenumberModel)[k]
  >
}
