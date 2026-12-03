import { t, type UnwrapSchema } from 'elysia'

export const ActionDeleteenvironmentconfigurationModel = {
  GET_DeleteEnvironmentConfigurationQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    EnvironmentName: t.String({ minLength: 4, maxLength: 40 }),
    Action: t.Literal('DeleteEnvironmentConfiguration'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DeleteEnvironmentConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteEnvironmentConfigurationQuery: t.Object({
    Action: t.Literal('DeleteEnvironmentConfiguration'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DeleteEnvironmentConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeleteenvironmentconfigurationModel = {
  [k in keyof typeof ActionDeleteenvironmentconfigurationModel]: UnwrapSchema<
    (typeof ActionDeleteenvironmentconfigurationModel)[k]
  >
}
