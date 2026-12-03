import { t, type UnwrapSchema } from 'elysia'

export const ActionSendcustomverificationemailModel = {
  GET_SendCustomVerificationEmailQuery: t.Object({
    EmailAddress: t.String(),
    TemplateName: t.String(),
    ConfigurationSetName: t.Optional(t.String()),
    Action: t.Literal('SendCustomVerificationEmail'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_SendCustomVerificationEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SendCustomVerificationEmailQuery: t.Object({
    Action: t.Literal('SendCustomVerificationEmail'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_SendCustomVerificationEmailHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSendcustomverificationemailModel = {
  [k in keyof typeof ActionSendcustomverificationemailModel]: UnwrapSchema<
    (typeof ActionSendcustomverificationemailModel)[k]
  >
}
