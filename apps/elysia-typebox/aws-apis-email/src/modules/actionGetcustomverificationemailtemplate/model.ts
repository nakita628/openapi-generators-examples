import { t, type UnwrapSchema } from 'elysia'

export const ActionGetcustomverificationemailtemplateModel = {
  GET_GetCustomVerificationEmailTemplateQuery: t.Object({
    TemplateName: t.String(),
    Action: t.Literal('GetCustomVerificationEmailTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_GetCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetCustomVerificationEmailTemplateQuery: t.Object({
    Action: t.Literal('GetCustomVerificationEmailTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_GetCustomVerificationEmailTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetcustomverificationemailtemplateModel = {
  [k in keyof typeof ActionGetcustomverificationemailtemplateModel]: UnwrapSchema<
    (typeof ActionGetcustomverificationemailtemplateModel)[k]
  >
}
