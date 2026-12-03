import { t, type UnwrapSchema } from 'elysia'

export const ActionCheckifphonenumberisoptedoutModel = {
  GET_CheckIfPhoneNumberIsOptedOutQuery: t.Object({
    phoneNumber: t.String(),
    Action: t.Literal('CheckIfPhoneNumberIsOptedOut'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_CheckIfPhoneNumberIsOptedOutHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CheckIfPhoneNumberIsOptedOutQuery: t.Object({
    Action: t.Literal('CheckIfPhoneNumberIsOptedOut'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_CheckIfPhoneNumberIsOptedOutHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCheckifphonenumberisoptedoutModel = {
  [k in keyof typeof ActionCheckifphonenumberisoptedoutModel]: UnwrapSchema<
    (typeof ActionCheckifphonenumberisoptedoutModel)[k]
  >
}
