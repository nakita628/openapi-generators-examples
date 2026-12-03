import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribetyperegistrationModel = {
  GET_DescribeTypeRegistrationQuery: t.Object({
    RegistrationToken: t.String({
      pattern: '[a-zA-Z0-9][-a-zA-Z0-9]*',
      minLength: 1,
      maxLength: 128,
    }),
    Action: t.Literal('DescribeTypeRegistration'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribeTypeRegistrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeTypeRegistrationQuery: t.Object({
    Action: t.Literal('DescribeTypeRegistration'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribeTypeRegistrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribetyperegistrationModel = {
  [k in keyof typeof ActionDescribetyperegistrationModel]: UnwrapSchema<
    (typeof ActionDescribetyperegistrationModel)[k]
  >
}
