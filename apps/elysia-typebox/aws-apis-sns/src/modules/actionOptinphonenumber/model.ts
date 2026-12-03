import { t, type UnwrapSchema } from 'elysia'

export const ActionOptinphonenumberModel = {
  GET_OptInPhoneNumberQuery: t.Object({
    phoneNumber: t.String(),
    Action: t.Literal('OptInPhoneNumber'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_OptInPhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_OptInPhoneNumberQuery: t.Object({
    Action: t.Literal('OptInPhoneNumber'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_OptInPhoneNumberHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionOptinphonenumberModel = {
  [k in keyof typeof ActionOptinphonenumberModel]: UnwrapSchema<
    (typeof ActionOptinphonenumberModel)[k]
  >
}
