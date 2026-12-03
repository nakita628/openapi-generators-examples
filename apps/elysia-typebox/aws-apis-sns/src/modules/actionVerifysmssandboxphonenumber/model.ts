import { t, type UnwrapSchema } from 'elysia'

export const ActionVerifysmssandboxphonenumberModel = {
  GET_VerifySMSSandboxPhoneNumberQuery: t.Object({
    PhoneNumber: t.String({ pattern: '^(\\+[0-9]{8,}|[0-9]{0,9})$', maxLength: 20 }),
    OneTimePassword: t.String({
      pattern: '^[0-9]+$',
      minLength: 5,
      maxLength: 8,
      description:
        'String of Origination/Destination address including phone numbers and email addresses',
    }),
    Action: t.Literal('VerifySMSSandboxPhoneNumber'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_VerifySMSSandboxPhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_VerifySMSSandboxPhoneNumberQuery: t.Object({
    Action: t.Literal('VerifySMSSandboxPhoneNumber'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_VerifySMSSandboxPhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionVerifysmssandboxphonenumberModel = {
  [k in keyof typeof ActionVerifysmssandboxphonenumberModel]: UnwrapSchema<
    (typeof ActionVerifysmssandboxphonenumberModel)[k]
  >
}
