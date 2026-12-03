import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletelaunchconfigurationModel = {
  GET_DeleteLaunchConfigurationQuery: t.Object({
    LaunchConfigurationName: t.String({ minLength: 1, maxLength: 255 }),
    Action: t.Literal('DeleteLaunchConfiguration'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DeleteLaunchConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteLaunchConfigurationQuery: t.Object({
    Action: t.Literal('DeleteLaunchConfiguration'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DeleteLaunchConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletelaunchconfigurationModel = {
  [k in keyof typeof ActionDeletelaunchconfigurationModel]: UnwrapSchema<
    (typeof ActionDeletelaunchconfigurationModel)[k]
  >
}
