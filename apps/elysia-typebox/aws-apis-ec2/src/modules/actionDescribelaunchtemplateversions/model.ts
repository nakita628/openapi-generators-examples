import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ActionDescribelaunchtemplateversionsModel = {
  GET_DescribeLaunchTemplateVersionsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    LaunchTemplateId: t.Optional(t.String()),
    LaunchTemplateName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9\\(\\)\\.\\-/_]+', minLength: 3, maxLength: 128 }),
    ),
    LaunchTemplateVersion: t.Optional(t.Array(t.String())),
    MinVersion: t.Optional(t.String()),
    MaxVersion: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Filter: t.Optional(t.Array(t.Intersect([FilterSchema, t.Unknown()]))),
    ResolveAlias: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeLaunchTemplateVersions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeLaunchTemplateVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeLaunchTemplateVersionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeLaunchTemplateVersions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeLaunchTemplateVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribelaunchtemplateversionsModel = {
  [k in keyof typeof ActionDescribelaunchtemplateversionsModel]: UnwrapSchema<
    (typeof ActionDescribelaunchtemplateversionsModel)[k]
  >
}
