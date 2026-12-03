import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletelaunchtemplateversionsModel = {
  GET_DeleteLaunchTemplateVersionsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    LaunchTemplateId: t.Optional(t.String()),
    LaunchTemplateName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+', minLength: 3, maxLength: 128 }),
    ),
    LaunchTemplateVersion: t.Array(t.String()),
    Action: t.Literal('DeleteLaunchTemplateVersions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteLaunchTemplateVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteLaunchTemplateVersionsQuery: t.Object({
    Action: t.Literal('DeleteLaunchTemplateVersions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteLaunchTemplateVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletelaunchtemplateversionsModel = {
  [k in keyof typeof ActionDeletelaunchtemplateversionsModel]: UnwrapSchema<
    (typeof ActionDeletelaunchtemplateversionsModel)[k]
  >
}
