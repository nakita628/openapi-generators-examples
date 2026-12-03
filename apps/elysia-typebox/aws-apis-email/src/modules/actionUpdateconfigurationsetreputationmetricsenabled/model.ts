import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateconfigurationsetreputationmetricsenabledModel = {
  GET_UpdateConfigurationSetReputationMetricsEnabledQuery: t.Object({
    ConfigurationSetName: t.String(),
    Enabled: t.Boolean(),
    Action: t.Literal('UpdateConfigurationSetReputationMetricsEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateConfigurationSetReputationMetricsEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateConfigurationSetReputationMetricsEnabledQuery: t.Object({
    Action: t.Literal('UpdateConfigurationSetReputationMetricsEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateConfigurationSetReputationMetricsEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateconfigurationsetreputationmetricsenabledModel = {
  [k in keyof typeof ActionUpdateconfigurationsetreputationmetricsenabledModel]: UnwrapSchema<
    (typeof ActionUpdateconfigurationsetreputationmetricsenabledModel)[k]
  >
}
