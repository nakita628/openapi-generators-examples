import { t, type UnwrapSchema } from 'elysia'
import { ConfigurationOptionSettingSchema } from '../../components/schemas'

export const ActionValidateconfigurationsettingsModel = {
  GET_ValidateConfigurationSettingsQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    TemplateName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    OptionSettings: t.Array(ConfigurationOptionSettingSchema),
    Action: t.Literal('ValidateConfigurationSettings'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_ValidateConfigurationSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ValidateConfigurationSettingsQuery: t.Object({
    Action: t.Literal('ValidateConfigurationSettings'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_ValidateConfigurationSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionValidateconfigurationsettingsModel = {
  [k in keyof typeof ActionValidateconfigurationsettingsModel]: UnwrapSchema<
    (typeof ActionValidateconfigurationsettingsModel)[k]
  >
}
