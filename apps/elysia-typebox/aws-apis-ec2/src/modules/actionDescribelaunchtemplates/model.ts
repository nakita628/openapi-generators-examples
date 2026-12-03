import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribelaunchtemplatesModel = {
  GET_DescribeLaunchTemplatesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    LaunchTemplateId: t.Optional(t.Array(t.String())),
    LaunchTemplateName: t.Optional(
      t.Array(t.String({ pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+', minLength: 3, maxLength: 128 })),
    ),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 200 })),
    Action: t.Literal('DescribeLaunchTemplates'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeLaunchTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLaunchTemplatesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeLaunchTemplates'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeLaunchTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribelaunchtemplatesModel = {
  [k in keyof typeof ActionDescribelaunchtemplatesModel]: UnwrapSchema<
    (typeof ActionDescribelaunchtemplatesModel)[k]
  >
}
