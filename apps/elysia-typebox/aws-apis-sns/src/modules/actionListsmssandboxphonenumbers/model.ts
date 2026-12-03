import { t, type UnwrapSchema } from 'elysia'

export const ActionListsmssandboxphonenumbersModel = {
  GET_ListSMSSandboxPhoneNumbersQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    Action: t.Literal('ListSMSSandboxPhoneNumbers'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_ListSMSSandboxPhoneNumbersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListSMSSandboxPhoneNumbersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListSMSSandboxPhoneNumbers'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_ListSMSSandboxPhoneNumbersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListsmssandboxphonenumbersModel = {
  [k in keyof typeof ActionListsmssandboxphonenumbersModel]: UnwrapSchema<
    (typeof ActionListsmssandboxphonenumbersModel)[k]
  >
}
