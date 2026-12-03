import { t, type UnwrapSchema } from 'elysia'
import {
  ApplicationNameSchema,
  ConfigurationOptionSettingSchema,
  ConfigurationTemplateNameSchema,
  TagSchema,
} from '../../components/schemas'

export const ActionCreateconfigurationtemplateModel = {
  GET_CreateConfigurationTemplateQuery: t.Object({
    ApplicationName: t.String({ minLength: 1, maxLength: 100 }),
    TemplateName: t.String({ minLength: 1, maxLength: 100 }),
    SolutionStackName: t.Optional(t.String()),
    PlatformArn: t.Optional(t.String()),
    SourceConfiguration: t.Optional(
      t.ObjectString(
        {
          ApplicationName: t.Optional(t.Intersect([ApplicationNameSchema, t.Unknown()])),
          TemplateName: t.Optional(t.Intersect([ConfigurationTemplateNameSchema, t.Unknown()])),
        },
        { description: 'A specification for an environment configuration.' },
      ),
    ),
    EnvironmentId: t.Optional(t.String()),
    Description: t.Optional(t.String({ maxLength: 200 })),
    OptionSettings: t.Optional(t.Array(ConfigurationOptionSettingSchema)),
    Tags: t.Optional(t.Array(TagSchema)),
    Action: t.Literal('CreateConfigurationTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateConfigurationTemplateQuery: t.Object({
    Action: t.Literal('CreateConfigurationTemplate'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateConfigurationTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateconfigurationtemplateModel = {
  [k in keyof typeof ActionCreateconfigurationtemplateModel]: UnwrapSchema<
    (typeof ActionCreateconfigurationtemplateModel)[k]
  >
}
