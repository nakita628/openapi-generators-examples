import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdateconfigurationsetsendingenabledModel = {
  GET_UpdateConfigurationSetSendingEnabledQuery: t.Object({
    ConfigurationSetName: t.String(),
    Enabled: t.Boolean(),
    Action: t.Literal('UpdateConfigurationSetSendingEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_UpdateConfigurationSetSendingEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdateConfigurationSetSendingEnabledQuery: t.Object({
    Action: t.Literal('UpdateConfigurationSetSendingEnabled'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_UpdateConfigurationSetSendingEnabledHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdateconfigurationsetsendingenabledModel = {
  [k in keyof typeof ActionUpdateconfigurationsetsendingenabledModel]: UnwrapSchema<
    (typeof ActionUpdateconfigurationsetsendingenabledModel)[k]
  >
}
