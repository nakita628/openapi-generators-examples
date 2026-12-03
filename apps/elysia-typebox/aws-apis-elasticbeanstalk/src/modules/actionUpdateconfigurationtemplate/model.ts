import { t, type UnwrapSchema } from 'elysia'
import {
  ConfigurationOptionSettingSchema,
  OptionSpecificationSchema,
} from '../../components/schemas'

export const ActionUpdateconfigurationtemplateModel = {
  GET_UpdateConfigurationTemplateQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    TemplateName: t.String({ minLength: 1, maxLength: 100 }),
    Description: t.Optional(t.String({ maxLength: 200 })),
    OptionSettings: t.Optional(t.Array(ConfigurationOptionSettingSchema)),
    OptionsToRemove: t.Optional(t.Array(OptionSpecificationSchema)),
    Action: t.Literal('UpdateConfigurationTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateConfigurationTemplateQuery: t.Object({
    Action: t.Literal('UpdateConfigurationTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateconfigurationtemplateModel = {
  [k in keyof typeof ActionUpdateconfigurationtemplateModel]: UnwrapSchema<
    (typeof ActionUpdateconfigurationtemplateModel)[k]
  >
}
