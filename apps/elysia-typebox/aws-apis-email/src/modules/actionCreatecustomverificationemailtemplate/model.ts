import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatecustomverificationemailtemplateModel = {
  GET_CreateCustomVerificationEmailTemplateQuery: t.Object({
    TemplateName: t.String(),
    FromEmailAddress: t.String(),
    TemplateSubject: t.String(),
    TemplateContent: t.String(),
    SuccessRedirectionURL: t.String(),
    FailureRedirectionURL: t.String(),
    Action: t.Literal('CreateCustomVerificationEmailTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCustomVerificationEmailTemplateQuery: t.Object({
    Action: t.Literal('CreateCustomVerificationEmailTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecustomverificationemailtemplateModel = {
  [k in keyof typeof ActionCreatecustomverificationemailtemplateModel]: UnwrapSchema<
    (typeof ActionCreatecustomverificationemailtemplateModel)[k]
  >
}
