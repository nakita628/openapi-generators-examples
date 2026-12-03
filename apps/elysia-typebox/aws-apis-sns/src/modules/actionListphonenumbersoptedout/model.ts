import { t, type UnwrapSchema } from 'elysia'

export const ActionListphonenumbersoptedoutModel = {
  GET_ListPhoneNumbersOptedOutQuery: t.Object({
    nextToken: t.Optional(t.String()),
    Action: t.Literal('ListPhoneNumbersOptedOut'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ListPhoneNumbersOptedOutHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListPhoneNumbersOptedOutQuery: t.Object({
    nextToken: t.Optional(t.String()),
    Action: t.Literal('ListPhoneNumbersOptedOut'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ListPhoneNumbersOptedOutHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListphonenumbersoptedoutModel = {
  [k in keyof typeof ActionListphonenumbersoptedoutModel]: UnwrapSchema<
    (typeof ActionListphonenumbersoptedoutModel)[k]
  >
}
