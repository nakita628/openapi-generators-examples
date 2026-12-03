import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteconfigurationsettrackingoptionsModel = {
  GET_DeleteConfigurationSetTrackingOptionsQuery: t.Object({
    ConfigurationSetName: t.String(),
    Action: t.Literal('DeleteConfigurationSetTrackingOptions'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteConfigurationSetTrackingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteConfigurationSetTrackingOptionsQuery: t.Object({
    Action: t.Literal('DeleteConfigurationSetTrackingOptions'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteConfigurationSetTrackingOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteconfigurationsettrackingoptionsModel = {
  [k in keyof typeof ActionDeleteconfigurationsettrackingoptionsModel]: UnwrapSchema<
    (typeof ActionDeleteconfigurationsettrackingoptionsModel)[k]
  >
}
