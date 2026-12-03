import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletecustomverificationemailtemplateModel = {
  GET_DeleteCustomVerificationEmailTemplateQuery: t.Object({
    TemplateName: t.String(),
    Action: t.Literal('DeleteCustomVerificationEmailTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteCustomVerificationEmailTemplateQuery: t.Object({
    Action: t.Literal('DeleteCustomVerificationEmailTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletecustomverificationemailtemplateModel = {
  [k in keyof typeof ActionDeletecustomverificationemailtemplateModel]: UnwrapSchema<
    (typeof ActionDeletecustomverificationemailtemplateModel)[k]
  >
}
