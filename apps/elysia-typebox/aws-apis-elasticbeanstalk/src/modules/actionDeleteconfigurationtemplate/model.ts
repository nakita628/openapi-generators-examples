import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteconfigurationtemplateModel = {
  GET_DeleteConfigurationTemplateQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    TemplateName: t.String({ minLength: 1, maxLength: 100 }),
    Action: t.Literal('DeleteConfigurationTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteConfigurationTemplateQuery: t.Object({
    Action: t.Literal('DeleteConfigurationTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteconfigurationtemplateModel = {
  [k in keyof typeof ActionDeleteconfigurationtemplateModel]: UnwrapSchema<
    (typeof ActionDeleteconfigurationtemplateModel)[k]
  >
}
