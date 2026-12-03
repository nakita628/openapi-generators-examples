import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteconfigurationsetModel = {
  GET_DeleteConfigurationSetQuery: t.Object({
    ConfigurationSetName: t.String(),
    Action: t.Literal('DeleteConfigurationSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteConfigurationSetQuery: t.Object({
    Action: t.Literal('DeleteConfigurationSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteconfigurationsetModel = {
  [k in keyof typeof ActionDeleteconfigurationsetModel]: UnwrapSchema<
    (typeof ActionDeleteconfigurationsetModel)[k]
  >
}
