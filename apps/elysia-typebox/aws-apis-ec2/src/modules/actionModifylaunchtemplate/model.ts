import { t, type UnwrapSchema } from 'elysia'

export const ActionModifylaunchtemplateModel = {
  GET_ModifyLaunchTemplateQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    LaunchTemplateId: t.Optional(t.String()),
    LaunchTemplateName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+', minLength: 3, maxLength: 128 }),
    ),
    SetDefaultVersion: t.Optional(t.String()),
    Action: t.Literal('ModifyLaunchTemplate'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyLaunchTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyLaunchTemplateQuery: t.Object({
    Action: t.Literal('ModifyLaunchTemplate'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyLaunchTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifylaunchtemplateModel = {
  [k in keyof typeof ActionModifylaunchtemplateModel]: UnwrapSchema<
    (typeof ActionModifylaunchtemplateModel)[k]
  >
}
