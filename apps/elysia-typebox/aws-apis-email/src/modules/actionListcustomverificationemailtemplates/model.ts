import { t, type UnwrapSchema } from 'elysia'

export const ActionListcustomverificationemailtemplatesModel = {
  GET_ListCustomVerificationEmailTemplatesQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    Action: t.Literal('ListCustomVerificationEmailTemplates'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ListCustomVerificationEmailTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListCustomVerificationEmailTemplatesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListCustomVerificationEmailTemplates'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ListCustomVerificationEmailTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListcustomverificationemailtemplatesModel = {
  [k in keyof typeof ActionListcustomverificationemailtemplatesModel]: UnwrapSchema<
    (typeof ActionListcustomverificationemailtemplatesModel)[k]
  >
}
