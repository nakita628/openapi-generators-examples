import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdatecustomverificationemailtemplateModel = {
  GET_UpdateCustomVerificationEmailTemplateQuery: t.Object({
    TemplateName: t.String(),
    FromEmailAddress: t.Optional(t.String()),
    TemplateSubject: t.Optional(t.String()),
    TemplateContent: t.Optional(t.String()),
    SuccessRedirectionURL: t.Optional(t.String()),
    FailureRedirectionURL: t.Optional(t.String()),
    Action: t.Literal('UpdateCustomVerificationEmailTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateCustomVerificationEmailTemplateQuery: t.Object({
    Action: t.Literal('UpdateCustomVerificationEmailTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatecustomverificationemailtemplateModel = {
  [k in keyof typeof ActionUpdatecustomverificationemailtemplateModel]: UnwrapSchema<
    (typeof ActionUpdatecustomverificationemailtemplateModel)[k]
  >
}
