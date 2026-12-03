import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeconfigurationsettingsModel = {
  GET_DescribeConfigurationSettingsQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    TemplateName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    Action: t.Literal('DescribeConfigurationSettings'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeConfigurationSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeConfigurationSettingsQuery: t.Object({
    Action: t.Literal('DescribeConfigurationSettings'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeConfigurationSettingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeconfigurationsettingsModel = {
  [k in keyof typeof ActionDescribeconfigurationsettingsModel]: UnwrapSchema<
    (typeof ActionDescribeconfigurationsettingsModel)[k]
  >
}
