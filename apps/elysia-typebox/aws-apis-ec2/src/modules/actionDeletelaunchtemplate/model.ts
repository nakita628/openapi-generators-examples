import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletelaunchtemplateModel = {
  GET_DeleteLaunchTemplateQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    LaunchTemplateId: t.Optional(t.String()),
    LaunchTemplateName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+', minLength: 3, maxLength: 128 }),
    ),
    Action: t.Literal('DeleteLaunchTemplate'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteLaunchTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteLaunchTemplateQuery: t.Object({
    Action: t.Literal('DeleteLaunchTemplate'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteLaunchTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletelaunchtemplateModel = {
  [k in keyof typeof ActionDeletelaunchtemplateModel]: UnwrapSchema<
    (typeof ActionDeletelaunchtemplateModel)[k]
  >
}
